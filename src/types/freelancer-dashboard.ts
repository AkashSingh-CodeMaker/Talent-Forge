import type { ApplicationStatus } from "./applicant";
import type { ID } from "./common";

export interface FreelancerApplication {
  id: ID;
  freelancerId: ID;
  companyId: ID;
  companyName: string;
  companyLogo?: string;
  roleTitle: string;
  projectTitle?: string;
  proposedRate: number;
  status: ApplicationStatus;
  coverLetter: string;
  appliedAt: string;
}

export interface FreelancerApplicationFilters {
  query?: string;
  freelancerId?: ID;
  status?: ApplicationStatus;
}

export interface FreelancerDashboardStats {
  monthlyEarnings: number;
  activeContracts: number;
  pendingApplications: number;
  profileStrength: number;
  talentScore: number;
  totalEarned: number;
  unreadMessages: number;
  completionRate: number;
}

export interface ProfileStrengthBreakdown {
  label: string;
  completed: boolean;
  weight: number;
}
