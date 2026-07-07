export * from "./common";
export * from "./user";
export * from "./freelancer";
export * from "./freelancer-profile";
export * from "./company";
export * from "./project";
export * from "./contract";
export * from "./message";
export * from "./payment";
export * from "./admin";
export * from "./applicant";
export * from "./team-member";
export * from "./freelancer-dashboard";
export * from "./mock-data";

export interface DashboardStats {
  totalProjects: number;
  activeContracts: number;
  totalSpend: number;
  pendingApplications: number;
  activeProjects: number;
  monthlySpend: number;
  unreadMessages: number;
  completionRate: number;
}

export interface ActivityItem {
  id: string;
  type: "contract" | "project" | "payment" | "message" | "hire";
  title: string;
  description: string;
  timestamp: string;
  metadata?: Record<string, string>;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}
