"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { PageLoader } from "@/components/shared";
import { StatusBadge } from "@/components/shared/status-badge";
import { Progress } from "@/components/ui/progress";
import {
  AdminFilters,
  AdminModuleShell,
} from "@/features/admin/components/admin-module-shell";
import { useAdminContracts } from "@/hooks/use-admin-api";
import { useDebounce } from "@/hooks/use-mounted";
import { formatCurrency, formatDate } from "@/lib/format";

export default function AdminContractsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading } = useAdminContracts({
    query: debouncedSearch || undefined,
    status: status !== "all" ? status : undefined,
    limit: 50,
  });

  return (
    <AdminModuleShell
      title="Contracts"
      description="All platform contracts — status, signatures, and progress"
    >
      <AdminFilters
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search contracts…"
        filters={[
          {
            value: status,
            onChange: setStatus,
            options: [
              { value: "all", label: "All statuses" },
              { value: "active", label: "Active" },
              { value: "pending", label: "Pending" },
              { value: "draft", label: "Draft" },
              { value: "completed", label: "Completed" },
              { value: "cancelled", label: "Cancelled" },
            ],
          },
        ]}
      />
      {isLoading ? (
        <PageLoader />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border-subtle">
          <table className="w-full text-body-sm">
            <thead>
              <tr className="border-b border-border-subtle bg-muted/20 text-left text-caption text-muted-foreground">
                <th className="px-4 py-3 font-medium">Contract</th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">Parties</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">Progress</th>
                <th className="px-4 py-3 font-medium text-right">Value</th>
                <th className="hidden px-4 py-3 font-medium lg:table-cell">Signed</th>
              </tr>
            </thead>
            <tbody>
              {data?.data.map((c) => (
                <tr key={c.id} className="border-b border-border-subtle/50 hover:bg-muted/10">
                  <td className="px-4 py-3">
                    <p className="font-medium max-w-[240px] truncate">{c.title}</p>
                    <p className="text-caption text-muted-foreground capitalize">{c.type}</p>
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">
                    <p>{c.companyName}</p>
                    <p className="text-caption text-muted-foreground">{c.freelancerName}</p>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell w-32">
                    <div className="flex items-center gap-2">
                      <Progress value={c.progress} className="h-1.5 flex-1" />
                      <span className="text-caption">{c.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatCurrency(c.amount)}
                  </td>
                  <td className="hidden px-4 py-3 lg:table-cell">
                    <div className="flex gap-2">
                      {c.signedByCompany ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                      {c.signedByFreelancer ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminModuleShell>
  );
}
