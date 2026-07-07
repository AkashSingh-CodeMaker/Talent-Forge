"use client";

import { StatusBadge } from "@/components/shared";
import { formatCurrency, formatDate, formatRelativeTime } from "@/lib/format";
import type { Withdrawal } from "@/types";

interface WithdrawalsTableProps {
  withdrawals: Withdrawal[];
}

export function WithdrawalsTable({ withdrawals }: WithdrawalsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-subtle">
      <table className="w-full text-body-sm">
        <thead>
          <tr className="border-b border-border-subtle bg-muted/30 text-left text-caption text-muted-foreground">
            <th className="px-4 py-3 font-medium">Destination</th>
            <th className="px-4 py-3 font-medium">Method</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium text-right">Amount</th>
            <th className="hidden px-4 py-3 font-medium sm:table-cell">
              Requested
            </th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">
              Completed
            </th>
          </tr>
        </thead>
        <tbody>
          {withdrawals.map((wd) => (
            <tr
              key={wd.id}
              className="border-b border-border-subtle/50 transition-colors hover:bg-muted/20 last:border-0"
            >
              <td className="px-4 py-3 font-medium">{wd.destination}</td>
              <td className="px-4 py-3 capitalize">
                {wd.method.replace("_", " ")}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={wd.status} />
              </td>
              <td className="px-4 py-3 text-right">
                <p className="font-semibold">{formatCurrency(wd.netAmount)}</p>
                <p className="text-caption text-muted-foreground">
                  −{formatCurrency(wd.fee)} fee
                </p>
              </td>
              <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                {formatRelativeTime(wd.requestedAt)}
              </td>
              <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                {wd.completedAt ? formatDate(wd.completedAt) : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {withdrawals.length === 0 && (
        <p className="py-12 text-center text-body-sm text-muted-foreground">
          No withdrawals yet
        </p>
      )}
    </div>
  );
}
