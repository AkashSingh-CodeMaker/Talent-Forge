"use client";

import { CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/format";
import type { ContractPaymentRecord } from "@/types";

const statusVariant: Record<
  ContractPaymentRecord["status"],
  "default" | "secondary" | "success" | "warning" | "destructive" | "info"
> = {
  pending: "warning",
  processing: "info",
  completed: "success",
  failed: "destructive",
  refunded: "secondary",
};

interface ContractPaymentsProps {
  payments: ContractPaymentRecord[];
  amountPaid: number;
  amountPending: number;
  amountProcessing: number;
  contractAmount: number;
}

export function ContractPayments({
  payments,
  amountPaid,
  amountPending,
  amountProcessing,
  contractAmount,
}: ContractPaymentsProps) {
  const paidPercent = Math.round((amountPaid / contractAmount) * 100);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border-subtle bg-emerald-500/5 p-4">
          <p className="text-body-xs text-muted-foreground">Paid</p>
          <p className="text-heading-sm font-bold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(amountPaid)}
          </p>
          <p className="text-caption text-muted-foreground">{paidPercent}% of contract</p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-amber-500/5 p-4">
          <p className="text-body-xs text-muted-foreground">Pending</p>
          <p className="text-heading-sm font-bold">{formatCurrency(amountPending)}</p>
        </div>
        <div className="rounded-xl border border-border-subtle bg-blue-500/5 p-4">
          <p className="text-body-xs text-muted-foreground">Processing</p>
          <p className="text-heading-sm font-bold">{formatCurrency(amountProcessing)}</p>
        </div>
      </div>

      {payments.length === 0 ? (
        <p className="py-6 text-center text-body-sm text-muted-foreground">
          No payment records yet.
        </p>
      ) : (
        <div className="space-y-2">
          {payments.map((payment) => (
            <div
              key={payment.id}
              className="flex flex-col gap-3 rounded-xl border border-border-subtle p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-brand-subtle p-2">
                  <CreditCard className="h-4 w-4 text-brand-purple-400" />
                </div>
                <div>
                  <p className="text-body-sm font-medium">
                    {payment.invoiceNumber}
                  </p>
                  <p className="text-body-xs text-muted-foreground">
                    {payment.description}
                    {payment.milestoneTitle && ` · ${payment.milestoneTitle}`}
                  </p>
                  <p className="mt-1 text-caption text-muted-foreground">
                    Due {formatDate(payment.dueDate)}
                    {payment.paidAt && ` · Paid ${formatDate(payment.paidAt)}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                <Badge variant={statusVariant[payment.status]} className="capitalize">
                  {payment.status}
                </Badge>
                <p className="text-body-sm font-semibold">
                  {formatCurrency(payment.amount)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
