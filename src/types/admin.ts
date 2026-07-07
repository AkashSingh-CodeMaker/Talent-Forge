import type { ChartDataPoint, ID } from "./index";
import type { UserRole } from "./user";

export type AdminUserStatus = "active" | "suspended" | "pending" | "banned";

export type FraudSeverity = "low" | "medium" | "high" | "critical";

export type FraudAlertStatus = "open" | "investigating" | "resolved" | "dismissed";

export type VerificationStatus = "pending" | "in_review" | "approved" | "rejected";

export type VerificationType =
  | "identity"
  | "business"
  | "payment_method"
  | "portfolio"
  | "background_check";

export type ReportType = "financial" | "compliance" | "usage" | "fraud" | "audit";

export type ReportStatus = "ready" | "generating" | "scheduled";

export interface AdminUserRecord {
  id: ID;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: UserRole;
  status: AdminUserStatus;
  companyId?: ID;
  companyName?: string;
  freelancerId?: ID;
  country: string;
  lastActiveAt: string;
  createdAt: string;
  loginCount: number;
  contractsCount: number;
  totalVolume: number;
}

export interface AdminCompanyRecord {
  id: ID;
  name: string;
  logo?: string;
  industry: string;
  size: string;
  location: string;
  status: "active" | "suspended" | "pending";
  verified: boolean;
  activeContracts: number;
  totalSpend: number;
  freelancerCount: number;
  joinedAt: string;
  contactEmail: string;
  riskScore: number;
}

export interface AdminContractRecord {
  id: ID;
  title: string;
  companyName: string;
  freelancerName: string;
  status: string;
  type: string;
  amount: number;
  progress: number;
  startDate: string;
  endDate: string;
  signedByCompany: boolean;
  signedByFreelancer: boolean;
  createdAt: string;
}

export interface AdminPaymentRecord {
  id: ID;
  invoiceNumber: string;
  companyName: string;
  freelancerName: string;
  amount: number;
  netAmount: number;
  status: string;
  method: string;
  createdAt: string;
  paidAt?: string;
}

export interface FraudAlert {
  id: ID;
  title: string;
  description: string;
  severity: FraudSeverity;
  status: FraudAlertStatus;
  entityType: "user" | "company" | "payment" | "contract";
  entityId: ID;
  entityName: string;
  detectedAt: string;
  assignedTo?: string;
  signals: string[];
}

export interface VerificationRequest {
  id: ID;
  type: VerificationType;
  status: VerificationStatus;
  submitterId: ID;
  submitterName: string;
  submitterRole: UserRole;
  submitterEmail: string;
  documentsSubmitted: number;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  notes?: string;
  priority: "low" | "normal" | "high";
}

export interface AdminReport {
  id: ID;
  title: string;
  type: ReportType;
  status: ReportStatus;
  period: string;
  generatedAt?: string;
  scheduledFor?: string;
  fileSize?: string;
  recordCount: number;
}

export interface AdminOverviewStats {
  totalUsers: number;
  totalCompanies: number;
  totalFreelancers: number;
  activeContracts: number;
  totalGMV: number;
  platformRevenue: number;
  pendingVerifications: number;
  openFraudAlerts: number;
  suspendedUsers: number;
  monthlyGrowth: number;
}

export interface AdminAnalytics {
  gmvChart: ChartDataPoint[];
  userGrowthChart: ChartDataPoint[];
  contractVolumeChart: ChartDataPoint[];
  revenueByCategory: { label: string; value: number; color: string }[];
  topCompanies: { name: string; spend: number }[];
}

export interface AdminFilters {
  query?: string;
  status?: string;
  role?: UserRole;
  severity?: FraudSeverity;
  type?: string;
}
