"use client";

import { useState } from "react";
import { PageLoader } from "@/components/shared";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  AdminFilters,
  AdminModuleShell,
} from "@/features/admin/components/admin-module-shell";
import { useAdminPayments } from "@/hooks/use-admin-api";
import { useDebounce } from "@/hooks/use-mounted";
import { formatCurrency, formatDate } from "@/lib/format";

export default function AdminPaymentsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading } = useAdminPayments({
    query: debouncedSearch || undefined,
    status: status !== "all" ? status : undefined,
    limit: 50,
  });

  return (
    <AdminModuleShell
      title="Payments"
      description="Platform-wide payment transactions and invoice tracking"
    >
      <AdminFilters
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search payments…"
        filters={[
          {
            value: status,
            onChange: setStatus,
            options: [
              { value: "all", label: "All statuses" },
              { value: "completed", label: "Completed" },
              { value: "processing", label: "Processing" },
              { value: "pending", label: "Pending" },
              { value: "failed", label: "Failed" },
              { value: "refunded", label: "Refunded" },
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
                <th className="px-4 py-3 font-medium">Invoice</th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">Company</th>
                <th className="hidden px-4 py-3 font-medium lg:table-cell">Freelancer</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">Method</th>
                <th className="px-4 py-3 font-medium text-right">Amount</th>
                <th className="hidden px-4 py-3 font-medium lg:table-cell">Date</th>
              </tr>
            </thead>
            <tbody>
              {data?.data.map((p) => (
                <tr key={p.id} className="border-b border-border-subtle/50 hover:bg-muted/10">
                  <td className="px-4 py-3 font-medium">{p.invoiceNumber}</td>
                  <td className="hidden px-4 py-3 md:table-cell">{p.companyName}</td>
                  <td className="hidden px-4 py-3 lg:table-cell">{p.freelancerName}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="hidden px-4 py-3 capitalize sm:table-cell">
                    {p.method.replace("_", " ")}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <p className="font-semibold">{formatCurrency(p.amount)}</p>
                    <p className="text-caption text-muted-foreground">
                      Net {formatCurrency(p.netAmount)}
                    </p>
                  </td>
                  <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                    {formatDate(p.paidAt ?? p.createdAt)}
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
