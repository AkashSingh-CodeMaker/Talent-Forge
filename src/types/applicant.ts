import type { APPLICATION_STATUSES } from "@/lib/constants";
import type { ID } from "./common";

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface Applicant {
  id: ID;
  freelancerId: ID;
  companyId: ID;
  projectId?: ID;
  projectTitle?: string;
  roleTitle: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  title: string;
  email: string;
  hourlyRate: number;
  talentScore: number;
  rating: number;
  skills: string[];
  yearsOfExperience: number;
  location: string;
  status: ApplicationStatus;
  coverLetter: string;
  appliedAt: string;
}

export interface ApplicantFilters {
  query?: string;
  companyId?: ID;
  status?: ApplicationStatus;
  projectId?: ID;
}
