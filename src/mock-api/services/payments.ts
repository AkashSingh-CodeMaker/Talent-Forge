import {
  filterByQuery,
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import {
  mockEscrowRecords,
  mockInvoices,
  mockPayments,
  mockWithdrawals,
} from "../data/payments";
import type {
  ChartDataPoint,
  PaginationParams,
  Payment,
  PaymentDashboardStats,
  PaymentFilters,
  PaymentSummary,
  TransactionBreakdown,
  EscrowFilters,
  EscrowRecord,
  Invoice,
  InvoiceFilters,
  Withdrawal,
  WithdrawalFilters,
} from "@/types";

function scopePayments(
  companyId?: string,
  freelancerId?: string
): Payment[] {
  let results = [...mockPayments];
  if (companyId) results = results.filter((p) => p.companyId === companyId);
  if (freelancerId) results = results.filter((p) => p.freelancerId === freelancerId);
  return results;
}

export async function getPayments(
  filters: PaymentFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = scopePayments(filters.companyId, filters.freelancerId);

  results = filterByQuery(results, filters.query, [
    "invoiceNumber",
    "contractTitle",
    "companyName",
    "freelancerName",
    "description",
  ]);

  if (filters.status) {
    results = results.filter((p) => p.status === filters.status);
  }

  if (filters.method) {
    results = results.filter((p) => p.method === filters.method);
  }

  if (filters.dateFrom) {
    results = results.filter(
      (p) => new Date(p.createdAt) >= new Date(filters.dateFrom!)
    );
  }

  if (filters.dateTo) {
    results = results.filter(
      (p) => new Date(p.createdAt) <= new Date(filters.dateTo!)
    );
  }

  results.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getPaymentById(id: string): Promise<Payment> {
  await simulateDelay();
  const payment = mockPayments.find((p) => p.id === id);
  if (!payment) throw new MockApiError("Payment not found", 404);
  return payment;
}

export async function getPaymentSummary(
  companyId?: string,
  freelancerId?: string
): Promise<PaymentSummary> {
  await simulateDelay(200);

  const payments = scopePayments(companyId, freelancerId);
  const completed = payments.filter((p) => p.status === "completed");
  const pending = payments.filter((p) => p.status === "pending");
  const processing = payments.filter((p) => p.status === "processing");

  const monthlyAmount = completed
    .filter((p) => {
      const d = new Date(p.paidAt ?? p.createdAt);
      return d.getMonth() === 5 && d.getFullYear() === 2025;
    })
    .reduce((sum, p) => sum + (freelancerId ? p.netAmount : p.amount), 0);

  return {
    totalPaid: completed.reduce(
      (sum, p) => sum + (freelancerId ? p.netAmount : p.amount),
      0
    ),
    totalPending: pending.reduce(
      (sum, p) => sum + (freelancerId ? p.netAmount : p.amount),
      0
    ),
    totalProcessing: processing.reduce(
      (sum, p) => sum + (freelancerId ? p.netAmount : p.amount),
      0
    ),
    monthlySpend: monthlyAmount,
    upcomingPayments: pending.length + processing.length,
  };
}

export async function getPaymentDashboardStats(
  companyId?: string,
  freelancerId?: string
): Promise<PaymentDashboardStats> {
  const summary = await getPaymentSummary(companyId, freelancerId);
  const payments = scopePayments(companyId, freelancerId);

  let escrow = [...mockEscrowRecords];
  let withdrawals = [...mockWithdrawals];
  let invoices = [...mockInvoices];

  if (companyId) {
    escrow = escrow.filter((e) => e.companyId === companyId);
    invoices = invoices.filter((i) => i.companyId === companyId);
  }
  if (freelancerId) {
    escrow = escrow.filter((e) => e.freelancerId === freelancerId);
    withdrawals = withdrawals.filter((w) => w.freelancerId === freelancerId);
    invoices = invoices.filter((i) => i.freelancerId === freelancerId);
  }

  const escrowHeld = escrow
    .filter((e) => e.status === "held" || e.status === "disputed")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalWithdrawn = withdrawals
    .filter((w) => w.status === "completed")
    .reduce((sum, w) => sum + w.netAmount, 0);

  const pendingWithdrawals = withdrawals
    .filter((w) => w.status === "pending" || w.status === "processing")
    .reduce((sum, w) => sum + w.amount, 0);

  const availableBalance = freelancerId
    ? Math.max(0, summary.totalPaid - totalWithdrawn - pendingWithdrawals)
    : 0;

  const overdueInvoices = invoices.filter((i) => i.status === "overdue").length;

  return {
    ...summary,
    escrowHeld,
    availableBalance,
    totalWithdrawn,
    invoiceCount: invoices.length,
    overdueInvoices,
    transactionCount: payments.length,
  };
}

export async function getEarningsChart(
  companyId?: string,
  freelancerId?: string
): Promise<ChartDataPoint[]> {
  await simulateDelay(150);

  const payments = scopePayments(companyId, freelancerId).filter(
    (p) => p.status === "completed"
  );

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const monthIndices = [0, 1, 2, 3, 4, 5];

  return months.map((label, i) => {
    const value = payments
      .filter((p) => {
        const d = new Date(p.paidAt ?? p.createdAt);
        return d.getMonth() === monthIndices[i] && d.getFullYear() === 2025;
      })
      .reduce(
        (sum, p) => sum + (freelancerId ? p.netAmount : p.amount),
        0
      );
    return { label, value };
  });
}

export async function getTransactionBreakdown(
  companyId?: string,
  freelancerId?: string
): Promise<TransactionBreakdown[]> {
  await simulateDelay(100);

  const payments = scopePayments(companyId, freelancerId);
  const statuses = ["completed", "processing", "pending", "failed", "refunded"] as const;
  const colors = [
    "var(--chart-3)",
    "var(--chart-1)",
    "var(--chart-4)",
    "var(--chart-5)",
    "var(--chart-2)",
  ];

  return statuses.map((status, i) => ({
    label: status.charAt(0).toUpperCase() + status.slice(1),
    value: payments
      .filter((p) => p.status === status)
      .reduce(
        (sum, p) => sum + (freelancerId ? p.netAmount : p.amount),
        0
      ),
    color: colors[i],
  })).filter((b) => b.value > 0);
}

export async function getWithdrawals(
  filters: WithdrawalFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockWithdrawals];
  if (filters.freelancerId) {
    results = results.filter((w) => w.freelancerId === filters.freelancerId);
  }
  if (filters.status) {
    results = results.filter((w) => w.status === filters.status);
  }
  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (w) =>
        w.destination.toLowerCase().includes(q) ||
        w.method.includes(q)
    );
  }

  results.sort(
    (a, b) =>
      new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getEscrowRecords(
  filters: EscrowFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockEscrowRecords];
  if (filters.companyId) {
    results = results.filter((e) => e.companyId === filters.companyId);
  }
  if (filters.freelancerId) {
    results = results.filter((e) => e.freelancerId === filters.freelancerId);
  }
  if (filters.status) {
    results = results.filter((e) => e.status === filters.status);
  }
  if (filters.query) {
    results = filterByQuery(results, filters.query, [
      "contractTitle",
      "milestoneTitle",
      "companyName",
      "freelancerName",
    ]);
  }

  results.sort(
    (a, b) =>
      new Date(b.heldAt).getTime() - new Date(a.heldAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getInvoices(
  filters: InvoiceFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockInvoices];
  if (filters.companyId) {
    results = results.filter((i) => i.companyId === filters.companyId);
  }
  if (filters.freelancerId) {
    results = results.filter((i) => i.freelancerId === filters.freelancerId);
  }
  if (filters.status) {
    results = results.filter((i) => i.status === filters.status);
  }
  if (filters.query) {
    results = filterByQuery(results, filters.query, [
      "invoiceNumber",
      "contractTitle",
      "companyName",
      "freelancerName",
    ]);
  }

  results.sort(
    (a, b) =>
      new Date(b.issuedAt).getTime() - new Date(a.issuedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getRecentPayments(limit = 5): Promise<Payment[]> {
  await simulateDelay(200);
  return [...mockPayments]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, limit);
}
