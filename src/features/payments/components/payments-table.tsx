"use client";

import { StatusBadge } from "@/components/shared";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Payment } from "@/types";

interface PaymentsTableProps {
  payments: Payment[];
  isFreelancer: boolean;
}

export function PaymentsTable({ payments, isFreelancer }: PaymentsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-subtle">
      <table className="w-full text-body-sm">
        <thead>
          <tr className="border-b border-border-subtle bg-muted/30 text-left text-caption text-muted-foreground">
            <th className="px-4 py-3 font-medium">Invoice</th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">
              {isFreelancer ? "Client" : "Freelancer"}
            </th>
            <th className="hidden px-4 py-3 font-medium lg:table-cell">
              Contract
            </th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="hidden px-4 py-3 font-medium sm:table-cell">Method</th>
            <th className="px-4 py-3 font-medium text-right">Amount</th>
            <th className="hidden px-4 py-3 font-medium lg:table-cell">Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr
              key={payment.id}
              className="border-b border-border-subtle/50 transition-colors hover:bg-muted/20 last:border-0"
            >
              <td className="px-4 py-3">
                <p className="font-medium">{payment.invoiceNumber}</p>
                <p className="truncate text-caption text-muted-foreground max-w-[160px]">
                  {payment.description}
                </p>
              </td>
              <td className="hidden px-4 py-3 md:table-cell">
                {isFreelancer ? payment.companyName : payment.freelancerName}
              </td>
              <td className="hidden max-w-[200px] truncate px-4 py-3 lg:table-cell">
                {payment.contractTitle}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={payment.status} />
              </td>
              <td className="hidden px-4 py-3 capitalize sm:table-cell">
                {payment.method.replace("_", " ")}
              </td>
              <td className="px-4 py-3 text-right">
                <p className="font-semibold">
                  {formatCurrency(
                    isFreelancer ? payment.netAmount : payment.amount
                  )}
                </p>
                {isFreelancer && payment.fee > 0 && (
                  <p className="text-caption text-muted-foreground">
                    −{formatCurrency(payment.fee)} fee
                  </p>
                )}
              </td>
              <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                {formatDate(payment.paidAt ?? payment.createdAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {payments.length === 0 && (
        <p className="py-12 text-center text-body-sm text-muted-foreground">
          No transactions found
        </p>
      )}
    </div>
  );
}
