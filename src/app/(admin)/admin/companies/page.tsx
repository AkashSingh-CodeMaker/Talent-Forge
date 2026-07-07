"use client";

import { useState } from "react";
import { PageLoader } from "@/components/shared";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  AdminFilters,
  AdminModuleShell,
} from "@/features/admin/components/admin-module-shell";
import { useAdminCompanies } from "@/hooks/use-admin-api";
import { useDebounce } from "@/hooks/use-mounted";
import { formatCurrency, formatDate } from "@/lib/format";

export default function AdminCompaniesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading } = useAdminCompanies({
    query: debouncedSearch || undefined,
    status: status !== "all" ? status : undefined,
    limit: 50,
  });

  return (
    <AdminModuleShell
      title="Companies"
      description="Enterprise clients, verification status, and risk scores"
    >
      <AdminFilters
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search companies…"
        filters={[
          {
            value: status,
            onChange: setStatus,
            options: [
              { value: "all", label: "All statuses" },
              { value: "active", label: "Active" },
              { value: "pending", label: "Pending" },
              { value: "suspended", label: "Suspended" },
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
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Industry</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">Contracts</th>
                <th className="px-4 py-3 font-medium text-right">Total Spend</th>
                <th className="hidden px-4 py-3 font-medium lg:table-cell">Risk</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">Joined</th>
              </tr>
            </thead>
            <tbody>
              {data?.data.map((co) => (
                <tr key={co.id} className="border-b border-border-subtle/50 hover:bg-muted/10">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {co.logo && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={co.logo} alt="" className="h-8 w-8 rounded-lg" />
                      )}
                      <div>
                        <p className="font-medium">{co.name}</p>
                        <p className="text-caption text-muted-foreground">{co.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{co.industry}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={co.status} />
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">{co.activeContracts}</td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatCurrency(co.totalSpend)}
                  </td>
                  <td className="hidden px-4 py-3 lg:table-cell">
                    <span
                      className={
                        co.riskScore > 60
                          ? "text-destructive"
                          : co.riskScore > 30
                            ? "text-amber-500"
                            : "text-emerald-500"
                      }
                    >
                      {co.riskScore}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                    {formatDate(co.joinedAt)}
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
