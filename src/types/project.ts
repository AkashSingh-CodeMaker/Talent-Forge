import type { PROJECT_STATUSES } from "@/lib/constants";
import type { ID } from "./common";

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface ProjectMilestone {
  id: ID;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  amount: number;
}

export interface Project {
  id: ID;
  title: string;
  description: string;
  companyId: ID;
  companyName: string;
  freelancerId?: ID;
  freelancerName?: string;
  status: ProjectStatus;
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  skills: string[];
  milestones: ProjectMilestone[];
  progress: number;
  priority: "low" | "medium" | "high" | "urgent";
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFilters {
  query?: string;
  status?: ProjectStatus;
  companyId?: ID;
  freelancerId?: ID;
  priority?: Project["priority"];
}
