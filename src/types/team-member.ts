import type { TEAM_ROLES } from "@/lib/constants";
import type { ID } from "./common";

export type TeamRole = (typeof TEAM_ROLES)[number];
export type TeamMemberStatus = "active" | "invited" | "inactive";

export interface TeamMember {
  id: ID;
  companyId: ID;
  userId: ID;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  role: TeamRole;
  department: string;
  status: TeamMemberStatus;
  joinedAt: string;
  lastActiveAt: string;
}

export interface TeamMemberFilters {
  query?: string;
  companyId?: ID;
  role?: TeamRole;
  status?: TeamMemberStatus;
}
