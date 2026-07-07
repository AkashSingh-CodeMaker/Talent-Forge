import type { PaymentStatus } from "./payment";
import type { CONTRACT_STATUSES } from "@/lib/constants";
import type { ID } from "./common";

export type ContractStatus = (typeof CONTRACT_STATUSES)[number];

export type ContractMilestoneStatus =
  | "pending"
  | "in_progress"
  | "submitted"
  | "approved"
  | "paid";

export type DeliverableStatus =
  | "not_started"
  | "in_progress"
  | "submitted"
  | "approved"
  | "rejected";

export type ContractTimelineEventType =
  | "created"
  | "sent"
  | "signed"
  | "milestone"
  | "payment"
  | "deliverable"
  | "amendment"
  | "completed"
  | "note";

export interface ContractTerm {
  id: ID;
  title: string;
  description: string;
}

export interface ContractMilestone {
  id: ID;
  title: string;
  description: string;
  dueDate: string;
  amount: number;
  status: ContractMilestoneStatus;
  completedAt?: string;
  paymentId?: ID;
}

export interface ContractDeliverable {
  id: ID;
  title: string;
  description: string;
  dueDate: string;
  status: DeliverableStatus;
  milestoneId?: ID;
  submittedAt?: string;
  approvedAt?: string;
  attachments?: { name: string; url: string; size?: string }[];
}

export interface ContractTimelineEvent {
  id: ID;
  type: ContractTimelineEventType;
  title: string;
  description: string;
  timestamp: string;
  actor?: string;
}

export interface ContractSignature {
  party: "company" | "freelancer";
  signerName: string;
  signerRole: string;
  signerEmail: string;
  signedAt?: string;
  signatureData?: string;
  ipAddress?: string;
}

export interface ContractPaymentRecord {
  id: ID;
  invoiceNumber: string;
  milestoneTitle?: string;
  amount: number;
  fee: number;
  netAmount: number;
  status: PaymentStatus;
  dueDate: string;
  paidAt?: string;
  description: string;
}

export interface Contract {
  id: ID;
  title: string;
  description: string;
  companyId: ID;
  companyName: string;
  freelancerId: ID;
  freelancerName: string;
  projectId?: ID;
  projectName?: string;
  status: ContractStatus;
  type: "fixed" | "hourly" | "retainer";
  amount: number;
  hourlyRate?: number;
  estimatedHours?: number;
  startDate: string;
  endDate: string;
  terms: ContractTerm[];
  signedByCompany: boolean;
  signedByFreelancer: boolean;
  progress?: number;
  createdAt: string;
  updatedAt: string;
}

export interface ContractDetail extends Contract {
  milestones: ContractMilestone[];
  deliverables: ContractDeliverable[];
  timeline: ContractTimelineEvent[];
  signatures: ContractSignature[];
  payments: ContractPaymentRecord[];
  amountPaid: number;
  amountPending: number;
  amountProcessing: number;
}

export interface ContractFilters {
  query?: string;
  status?: ContractStatus;
  companyId?: ID;
  freelancerId?: ID;
  type?: Contract["type"];
}

export interface ContractStats {
  total: number;
  active: number;
  pending: number;
  completed: number;
  totalValue: number;
  awaitingSignature: number;
}
