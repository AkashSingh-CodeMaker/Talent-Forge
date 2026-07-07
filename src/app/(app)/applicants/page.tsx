"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import {
  PageHeader,
  SearchInput,
  QueryState,
  ListRowSkeleton,
  StatCard,
} from "@/components/shared";
import { ApplicantRow } from "@/features/applicants";
import { useApplicants, useApplicantStats } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { APPLICATION_STATUSES } from "@/lib/constants";

export default function ApplicantsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data: stats } = useApplicantStats();
  const { data, isLoading, isError, refetch } = useApplicants({
    query: debouncedSearch || undefined,
    status:
      status !== "all"
        ? (status as (typeof APPLICATION_STATUSES)[number])
        : undefined,
    limit: 20,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Applicants"
        description="Review and manage freelancer applications for open roles"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Applications" value={stats?.total ?? 0} icon={UserPlus} />
        <StatCard title="Pending Review" value={stats?.pending ?? 0} />
        <StatCard
          title="Shortlisted"
          value={stats?.byStatus?.shortlisted ?? 0}
        />
        <StatCard title="In Interview" value={stats?.byStatus?.interview ?? 0} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search applicants by name, role, or skill..."
          className="flex-1"
        />
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {APPLICATION_STATUSES.map((s) => (
              <SelectItem key={s} value={s} className="capitalize">
                {s.replace("_", " ")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <QueryState
        isLoading={isLoading}
        isError={isError}
        isEmpty={!data?.data.length}
        onRetry={() => refetch()}
        loadingFallback={<ListRowSkeleton count={6} />}
        emptyState={{
          title: "No applicants found",
          description: "Applications will appear here when freelancers apply.",
          icon: UserPlus,
        }}
      >
        <div className="space-y-3">
          {data?.data.map((applicant, i) => (
            <ApplicantRow key={applicant.id} applicant={applicant} index={i} />
          ))}
        </div>
      </QueryState>
    </div>
  );
}
