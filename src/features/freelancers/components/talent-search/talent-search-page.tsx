"use client";

import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Users, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHeader, SearchInput, PageLoader, EmptyState } from "@/components/shared";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  useFreelancers,
  useFreelancerSkills,
  useFreelancerStats,
} from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import { FREELANCER_SORT_OPTIONS } from "@/lib/constants";
import { TalentSearchCard } from "./talent-search-card";
import {
  TalentSearchFilters,
  ActiveFilterTags,
  defaultFilters,
  type TalentSearchFiltersState,
} from "./talent-search-filters";
import { SavedSearchesPanel } from "./saved-searches-panel";

const PAGE_SIZE = 12;

function countActiveFilters(filters: TalentSearchFiltersState): number {
  let count = 0;
  if (filters.skills.length) count += filters.skills.length;
  if (filters.location) count++;
  if (filters.minRate) count++;
  if (filters.maxRate) count++;
  if (filters.minExperience) count++;
  if (filters.maxExperience) count++;
  if (filters.availability) count++;
  if (filters.verificationLevel) count++;
  if (filters.level) count++;
  return count;
}

export function TalentSearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("query") ?? "";

  const [filters, setFilters] = useState<TalentSearchFiltersState>({
    ...defaultFilters,
    query: initialQuery,
  });
  const [page, setPage] = useState(1);
  const debouncedQuery = useDebounce(filters.query, 300);

  const { data: skills } = useFreelancerSkills();
  const { data: stats } = useFreelancerStats();

  const apiFilters = useMemo(
    () => ({
      query: debouncedQuery || undefined,
      skills: filters.skills.length ? filters.skills : undefined,
      location: filters.location,
      minRate: filters.minRate,
      maxRate: filters.maxRate,
      minExperience: filters.minExperience,
      maxExperience: filters.maxExperience,
      availability: filters.availability,
      verificationLevel: filters.verificationLevel,
      level: filters.level,
      sortBy: filters.sortBy,
      page,
      limit: PAGE_SIZE,
    }),
    [debouncedQuery, filters, page]
  );

  const { data, isLoading, isFetching } = useFreelancers(apiFilters);

  const activeFilterCount = countActiveFilters(filters);

  const handleFiltersChange = useCallback(
    (next: TalentSearchFiltersState) => {
      setFilters(next);
      setPage(1);
    },
    []
  );

  const handleReset = useCallback(() => {
    setFilters({ ...defaultFilters, query: filters.query });
    setPage(1);
  }, [filters.query]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Talent Search"
        description="Find and hire vetted contract professionals"
      >
        {stats && (
          <div className="hidden items-center gap-3 text-body-sm text-muted-foreground sm:flex">
            <Badge variant="secondary">{stats.total} professionals</Badge>
            <Badge variant="success">{stats.available} available</Badge>
            <span>Avg. ${stats.avgRate}/hr</span>
          </div>
        )}
      </PageHeader>

      {/* Search bar + sort */}
      <div className="flex flex-col gap-4 lg:flex-row">
        <SearchInput
          value={filters.query ?? ""}
          onChange={(query) => handleFiltersChange({ ...filters, query })}
          placeholder="Search by name, role, skill, or keyword..."
          className="flex-1"
        />
        <Select
          value={filters.sortBy ?? "relevance"}
          onValueChange={(sortBy) =>
            handleFiltersChange({
              ...filters,
              sortBy: sortBy as TalentSearchFiltersState["sortBy"],
            })
          }
        >
          <SelectTrigger className="w-full lg:w-[200px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {FREELANCER_SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <ActiveFilterTags filters={filters} onChange={handleFiltersChange} />

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Sidebar filters */}
        <aside className="space-y-4">
          <SavedSearchesPanel
            currentFilters={filters}
            onApply={(f) => handleFiltersChange(f)}
          />
          <TalentSearchFilters
            filters={filters}
            onChange={handleFiltersChange}
            onReset={handleReset}
            skillOptions={skills ?? []}
            activeFilterCount={activeFilterCount}
            className="hidden lg:block"
          />
        </aside>

        {/* Results */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-body-sm text-muted-foreground">
              {isFetching ? (
                "Searching..."
              ) : (
                <>
                  <span className="font-medium text-foreground">
                    {data?.total ?? 0}
                  </span>{" "}
                  professionals found
                  {debouncedQuery && (
                    <> for &ldquo;{debouncedQuery}&rdquo;</>
                  )}
                </>
              )}
            </p>
          </div>

          {/* Mobile filters */}
          <TalentSearchFilters
            filters={filters}
            onChange={handleFiltersChange}
            onReset={handleReset}
            skillOptions={skills ?? []}
            activeFilterCount={activeFilterCount}
            className="lg:hidden"
          />

          {isLoading ? (
            <PageLoader />
          ) : data?.data.length === 0 ? (
            <EmptyState
              title="No professionals found"
              description="Try adjusting your search terms or filters"
              icon={Users}
            />
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3">
                {data?.data.map((freelancer, i) => (
                  <TalentSearchCard
                    key={freelancer.id}
                    freelancer={freelancer}
                    index={i}
                  />
                ))}
              </div>

              {/* Pagination */}
              {data && data.totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <span className="text-body-sm text-muted-foreground">
                    Page {data.page} of {data.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= data.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
