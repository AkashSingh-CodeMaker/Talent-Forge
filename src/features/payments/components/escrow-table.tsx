"use client";

import { Lock, Unlock } from "lucide-react";
import { StatusBadge } from "@/components/shared";
import { formatCurrency, formatDate } from "@/lib/format";
import type { EscrowRecord } from "@/types";
import { cn } from "@/lib/utils";

interface EscrowTableProps {
  records: EscrowRecord[];
  isFreelancer: boolean;
}

const statusIcons: Record<string, typeof Lock> = {
  held: Lock,
  released: Unlock,
  disputed: Lock,
  refunded: Unlock,
};

export function EscrowTable({ records, isFreelancer }: EscrowTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-subtle">
      <table className="w-full text-body-sm">
        <thead>
          <tr className="border-b border-border-subtle bg-muted/30 text-left text-caption text-muted-foreground">
            <th className="px-4 py-3 font-medium">Milestone</th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">
              Contract
            </th>
            <th className="hidden px-4 py-3 font-medium sm:table-cell">
              {isFreelancer ? "Client" : "Freelancer"}
            </th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium text-right">Amount</th>
            <th className="hidden px-4 py-3 font-medium lg:table-cell">
              Release
            </th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => {
            const Icon = statusIcons[record.status] ?? Lock;
            return (
              <tr
                key={record.id}
                className="border-b border-border-subtle/50 transition-colors hover:bg-muted/20 last:border-0"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        record.status === "held"
                          ? "text-amber-500"
                          : record.status === "disputed"
                            ? "text-destructive"
                            : "text-emerald-500"
                      )}
                    />
                    <span className="font-medium">{record.milestoneTitle}</span>
                  </div>
                </td>
                <td className="hidden max-w-[180px] truncate px-4 py-3 md:table-cell">
                  {record.contractTitle}
                </td>
                <td className="hidden px-4 py-3 sm:table-cell">
                  {isFreelancer
                    ? record.companyName
                    : record.freelancerName}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={record.status} />
                </td>
                <td className="px-4 py-3 text-right font-semibold">
                  {formatCurrency(record.amount)}
                </td>
                <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                  {record.releasedAt
                    ? formatDate(record.releasedAt)
                    : record.expectedRelease
                      ? `Est. ${formatDate(record.expectedRelease)}`
                      : "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {records.length === 0 && (
        <p className="py-12 text-center text-body-sm text-muted-foreground">
          No escrow records
        </p>
      )}
    </div>
  );
}
