"use client";

import { useState } from "react";
import { PageHeader, PageLoader } from "@/components/shared";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useEscrowRecords,
  useInvoices,
  usePaymentDashboardStats,
  usePayments,
  useWithdrawals,
} from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import { useIsFreelancer } from "@/hooks/use-freelancer";
import { PaymentOverviewStats } from "./payment-overview-stats";
import { EarningsTab } from "./earnings-tab";
import { PaymentFiltersBar } from "./payment-filters-bar";
import { PaymentsTable } from "./payments-table";
import { WithdrawalsTable } from "./withdrawals-table";
import { EscrowTable } from "./escrow-table";
import { InvoicesTable } from "./invoices-table";

export function PaymentDashboard() {
  const isFreelancer = useIsFreelancer();
  const { data: stats } = usePaymentDashboardStats();

  const [txnSearch, setTxnSearch] = useState("");
  const [txnStatus, setTxnStatus] = useState("all");
  const [txnMethod, setTxnMethod] = useState("all");
  const debouncedTxnSearch = useDebounce(txnSearch);

  const [wdStatus, setWdStatus] = useState("all");
  const [escrowStatus, setEscrowStatus] = useState("all");
  const [escrowSearch, setEscrowSearch] = useState("");
  const debouncedEscrowSearch = useDebounce(escrowSearch);

  const [invStatus, setInvStatus] = useState("all");
  const [invSearch, setInvSearch] = useState("");
  const debouncedInvSearch = useDebounce(invSearch);

  const { data: transactions, isLoading: txnLoading } = usePayments({
    query: debouncedTxnSearch || undefined,
    status:
      txnStatus !== "all"
        ? (txnStatus as "pending" | "processing" | "completed" | "failed" | "refunded")
        : undefined,
    method:
      txnMethod !== "all"
        ? (txnMethod as "bank_transfer" | "credit_card" | "paypal" | "wire")
        : undefined,
    limit: 50,
  });

  const { data: withdrawals, isLoading: wdLoading } = useWithdrawals({
    status:
      wdStatus !== "all"
        ? (wdStatus as "pending" | "processing" | "completed" | "failed")
        : undefined,
    limit: 20,
  });

  const { data: escrow, isLoading: escrowLoading } = useEscrowRecords({
    query: debouncedEscrowSearch || undefined,
    status:
      escrowStatus !== "all"
        ? (escrowStatus as "held" | "released" | "disputed" | "refunded")
        : undefined,
    limit: 20,
  });

  const { data: invoices, isLoading: invLoading } = useInvoices({
    query: debouncedInvSearch || undefined,
    status:
      invStatus !== "all"
        ? (invStatus as "draft" | "sent" | "paid" | "overdue" | "cancelled")
        : undefined,
    limit: 30,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments"
        description={
          isFreelancer
            ? "Track earnings, withdrawals, escrow, and invoices"
            : "Manage spend, escrow, invoices, and transaction history"
        }
      />

      <PaymentOverviewStats stats={stats} isFreelancer={isFreelancer} />

      <Tabs defaultValue="earnings" className="space-y-4">
        <TabsList className="glass-card h-auto flex-wrap justify-start gap-1 p-1">
          <TabsTrigger value="earnings">
            {isFreelancer ? "Earnings" : "Overview"}
          </TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          {isFreelancer && (
            <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
          )}
          <TabsTrigger value="escrow">Escrow</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
        </TabsList>

        <TabsContent value="earnings">
          <EarningsTab isFreelancer={isFreelancer} />
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <PaymentFiltersBar
            search={txnSearch}
            onSearchChange={setTxnSearch}
            status={txnStatus}
            onStatusChange={setTxnStatus}
            method={txnMethod}
            onMethodChange={setTxnMethod}
            searchPlaceholder="Search transactions…"
            statusOptions={[
              { value: "all", label: "All statuses" },
              { value: "completed", label: "Completed" },
              { value: "processing", label: "Processing" },
              { value: "pending", label: "Pending" },
              { value: "failed", label: "Failed" },
              { value: "refunded", label: "Refunded" },
            ]}
          />
          {txnLoading ? (
            <PageLoader />
          ) : (
            <PaymentsTable
              payments={transactions?.data ?? []}
              isFreelancer={isFreelancer}
            />
          )}
        </TabsContent>

        {isFreelancer && (
          <TabsContent value="withdrawals" className="space-y-4">
            <PaymentFiltersBar
              status={wdStatus}
              onStatusChange={setWdStatus}
              showSearch={false}
              statusOptions={[
                { value: "all", label: "All statuses" },
                { value: "completed", label: "Completed" },
                { value: "processing", label: "Processing" },
                { value: "pending", label: "Pending" },
                { value: "failed", label: "Failed" },
              ]}
            />
            {wdLoading ? (
              <PageLoader />
            ) : (
              <WithdrawalsTable withdrawals={withdrawals?.data ?? []} />
            )}
          </TabsContent>
        )}

        <TabsContent value="escrow" className="space-y-4">
          <PaymentFiltersBar
            search={escrowSearch}
            onSearchChange={setEscrowSearch}
            status={escrowStatus}
            onStatusChange={setEscrowStatus}
            searchPlaceholder="Search escrow…"
            statusOptions={[
              { value: "all", label: "All statuses" },
              { value: "held", label: "Held" },
              { value: "released", label: "Released" },
              { value: "disputed", label: "Disputed" },
              { value: "refunded", label: "Refunded" },
            ]}
          />
          {escrowLoading ? (
            <PageLoader />
          ) : (
            <EscrowTable
              records={escrow?.data ?? []}
              isFreelancer={isFreelancer}
            />
          )}
        </TabsContent>

        <TabsContent value="invoices" className="space-y-4">
          <PaymentFiltersBar
            search={invSearch}
            onSearchChange={setInvSearch}
            status={invStatus}
            onStatusChange={setInvStatus}
            searchPlaceholder="Search invoices…"
            statusOptions={[
              { value: "all", label: "All statuses" },
              { value: "paid", label: "Paid" },
              { value: "sent", label: "Sent" },
              { value: "overdue", label: "Overdue" },
              { value: "draft", label: "Draft" },
              { value: "cancelled", label: "Cancelled" },
            ]}
          />
          {invLoading ? (
            <PageLoader />
          ) : (
            <InvoicesTable
              invoices={invoices?.data ?? []}
              isFreelancer={isFreelancer}
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
