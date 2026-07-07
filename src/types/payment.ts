import type { PAYMENT_STATUSES } from "@/lib/constants";
import type { ID } from "./common";

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export type WithdrawalStatus = "pending" | "processing" | "completed" | "failed";

export type EscrowStatus = "held" | "released" | "disputed" | "refunded";

export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled";

export interface Payment {
  id: ID;
  invoiceNumber: string;
  contractId: ID;
  contractTitle: string;
  companyId: ID;
  companyName: string;
  freelancerId: ID;
  freelancerName: string;
  amount: number;
  fee: number;
  netAmount: number;
  status: PaymentStatus;
  method: "bank_transfer" | "credit_card" | "paypal" | "wire";
  dueDate: string;
  paidAt?: string;
  description: string;
  createdAt: string;
}

export interface Withdrawal {
  id: ID;
  freelancerId: ID;
  amount: number;
  fee: number;
  netAmount: number;
  method: "bank_transfer" | "paypal";
  status: WithdrawalStatus;
  destination: string;
  requestedAt: string;
  completedAt?: string;
}

export interface EscrowRecord {
  id: ID;
  contractId: ID;
  contractTitle: string;
  companyId: ID;
  companyName: string;
  freelancerId: ID;
  freelancerName: string;
  amount: number;
  status: EscrowStatus;
  milestoneTitle: string;
  heldAt: string;
  expectedRelease?: string;
  releasedAt?: string;
}

export interface Invoice {
  id: ID;
  invoiceNumber: string;
  paymentId?: ID;
  contractId: ID;
  contractTitle: string;
  companyId: ID;
  companyName: string;
  freelancerId: ID;
  freelancerName: string;
  subtotal: number;
  tax: number;
  total: number;
  status: InvoiceStatus;
  issuedAt: string;
  dueDate: string;
  paidAt?: string;
}

export interface PaymentSummary {
  totalPaid: number;
  totalPending: number;
  totalProcessing: number;
  monthlySpend: number;
  upcomingPayments: number;
}

export interface PaymentDashboardStats extends PaymentSummary {
  escrowHeld: number;
  availableBalance: number;
  totalWithdrawn: number;
  invoiceCount: number;
  overdueInvoices: number;
  transactionCount: number;
}

export interface PaymentFilters {
  query?: string;
  status?: PaymentStatus;
  companyId?: ID;
  freelancerId?: ID;
  method?: Payment["method"];
  dateFrom?: string;
  dateTo?: string;
}

export interface WithdrawalFilters {
  query?: string;
  status?: WithdrawalStatus;
  freelancerId?: ID;
}

export interface EscrowFilters {
  query?: string;
  status?: EscrowStatus;
  companyId?: ID;
  freelancerId?: ID;
}

export interface InvoiceFilters {
  query?: string;
  status?: InvoiceStatus;
  companyId?: ID;
  freelancerId?: ID;
}

export interface PaymentChartSeries {
  label: string;
  data: { label: string; value: number }[];
}

export interface TransactionBreakdown {
  label: string;
  value: number;
  color: string;
}
