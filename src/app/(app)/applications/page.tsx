"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import {
  PageHeader,
  SearchInput,
  PageLoader,
  EmptyState,
  StatCard,
} from "@/components/shared";
import { ApplicationRow } from "@/features/freelancer-applications";
import {
  useFreelancerApplications,
  useFreelancerApplicationStats,
} from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import { useIsFreelancer } from "@/hooks/use-freelancer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { APPLICATION_STATUSES } from "@/lib/constants";

export default function ApplicationsPage() {
  const isFreelancer = useIsFreelancer();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data: stats } = useFreelancerApplicationStats();
  const { data, isLoading } = useFreelancerApplications({
    query: debouncedSearch || undefined,
    status:
      status !== "all"
        ? (status as (typeof APPLICATION_STATUSES)[number])
        : undefined,
    limit: 20,
  });

  useEffect(() => {
    if (!isFreelancer) router.replace("/dashboard");
  }, [isFreelancer, router]);

  if (!isFreelancer) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Applications"
        description="Track roles you've applied to and their status"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Applied" value={stats?.total ?? 0} icon={Send} />
        <StatCard title="Pending" value={stats?.pending ?? 0} />
        <StatCard title="Interviews" value={stats?.byStatus?.interview ?? 0} />
        <StatCard title="Hired" value={stats?.byStatus?.hired ?? 0} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by company or role..."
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

      {isLoading ? (
        <PageLoader />
      ) : data?.data.length === 0 ? (
        <EmptyState title="No applications found" icon={Send} />
      ) : (
        <div className="space-y-3">
          {data?.data.map((app, i) => (
            <ApplicationRow key={app.id} application={app} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
