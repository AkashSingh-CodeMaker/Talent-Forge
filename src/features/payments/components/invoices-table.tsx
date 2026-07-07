"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Invoice } from "@/types";

interface InvoicesTableProps {
  invoices: Invoice[];
  isFreelancer: boolean;
}

export function InvoicesTable({ invoices, isFreelancer }: InvoicesTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-subtle">
      <table className="w-full text-body-sm">
        <thead>
          <tr className="border-b border-border-subtle bg-muted/30 text-left text-caption text-muted-foreground">
            <th className="px-4 py-3 font-medium">Invoice #</th>
            <th className="hidden px-4 py-3 font-medium md:table-cell">
              Contract
            </th>
            <th className="hidden px-4 py-3 font-medium sm:table-cell">
              {isFreelancer ? "Client" : "Freelancer"}
            </th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium text-right">Total</th>
            <th className="hidden px-4 py-3 font-medium lg:table-cell">Due</th>
            <th className="px-4 py-3 font-medium w-10" />
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr
              key={inv.id}
              className="border-b border-border-subtle/50 transition-colors hover:bg-muted/20 last:border-0"
            >
              <td className="px-4 py-3 font-medium">{inv.invoiceNumber}</td>
              <td className="hidden max-w-[180px] truncate px-4 py-3 md:table-cell">
                {inv.contractTitle}
              </td>
              <td className="hidden px-4 py-3 sm:table-cell">
                {isFreelancer ? inv.companyName : inv.freelancerName}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={inv.status} />
              </td>
              <td className="px-4 py-3 text-right">
                <p className="font-semibold">{formatCurrency(inv.total)}</p>
                {inv.tax > 0 && (
                  <p className="text-caption text-muted-foreground">
                    incl. {formatCurrency(inv.tax)} tax
                  </p>
                )}
              </td>
              <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                {formatDate(inv.dueDate)}
              </td>
              <td className="px-4 py-3">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Download className="h-4 w-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {invoices.length === 0 && (
        <p className="py-12 text-center text-body-sm text-muted-foreground">
          No invoices found
        </p>
      )}
    </div>
  );
}
