"use client";

import { useState } from "react";
import { Building2 } from "lucide-react";
import {
  PageHeader,
  SearchInput,
  QueryState,
  CardGridSkeleton,
} from "@/components/shared";
import { CompanyCard } from "@/features/companies/components/company-card";
import { useCompanies } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading, isError, refetch } = useCompanies({
    query: debouncedSearch || undefined,
    limit: 20,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Companies"
        description="Enterprise clients hiring on TalentForge"
      />
      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search companies..."
        className="max-w-md"
        aria-label="Search companies"
      />
      <QueryState
        isLoading={isLoading}
        isError={isError}
        isEmpty={!data?.data.length}
        onRetry={() => refetch()}
        loadingFallback={<CardGridSkeleton count={6} />}
        emptyState={{
          title: "No companies found",
          description: "Try a different search term.",
          icon: Building2,
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data?.data.map((company, i) => (
            <CompanyCard key={company.id} company={company} index={i} />
          ))}
        </div>
      </QueryState>
    </div>
  );
}
