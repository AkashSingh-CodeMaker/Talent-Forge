"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import {
  PageHeader,
  SearchInput,
  QueryState,
  CardGridSkeleton,
} from "@/components/shared";
import { ContractCard } from "@/features/contracts/components/contract-card";
import { ContractListStats } from "@/features/contracts/components/contract-list-stats";
import { useContracts, useContractStats } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import { useIsFreelancer } from "@/hooks/use-freelancer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ContractsPage() {
  const isFreelancer = useIsFreelancer();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data: stats } = useContractStats();
  const { data, isLoading, isError, refetch } = useContracts({
    query: debouncedSearch || undefined,
    status:
      status !== "all"
        ? (status as
            | "draft"
            | "pending"
            | "active"
            | "completed"
            | "cancelled")
        : undefined,
    type:
      type !== "all"
        ? (type as "fixed" | "hourly" | "retainer")
        : undefined,
    limit: 20,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contracts"
        description={
          isFreelancer
            ? "Manage your client contracts, milestones, and payments"
            : "Manage freelancer contracts, signatures, and deliverables"
        }
      />

      <ContractListStats stats={stats} />

      <div className="flex flex-col gap-4 sm:flex-row">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search contracts..."
          className="flex-1"
          aria-label="Search contracts"
        />
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full sm:w-[160px]" aria-label="Filter by status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-full sm:w-[140px]" aria-label="Filter by type">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="fixed">Fixed</SelectItem>
            <SelectItem value="hourly">Hourly</SelectItem>
            <SelectItem value="retainer">Retainer</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <QueryState
        isLoading={isLoading}
        isError={isError}
        isEmpty={!data?.data.length}
        onRetry={() => refetch()}
        loadingFallback={<CardGridSkeleton count={4} columns="sm:grid-cols-2" />}
        emptyState={{
          title: "No contracts found",
          description: "Contracts will appear here once created or assigned.",
          icon: FileText,
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {data?.data.map((contract, i) => (
            <ContractCard key={contract.id} contract={contract} index={i} />
          ))}
        </div>
      </QueryState>
    </div>
  );
}
