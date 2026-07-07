import type { VERIFICATION_LEVELS } from "@/lib/constants";
import type { FREELANCER_LEVELS } from "@/lib/constants";
import type { ID } from "./common";

export type { FreelancerCertification, FreelancerPortfolioItem } from "./mock-data";

export type FreelancerLevel = (typeof FREELANCER_LEVELS)[number];
export type VerificationLevel = (typeof VERIFICATION_LEVELS)[number];

export type FreelancerSortBy =
  | "relevance"
  | "talent_score"
  | "rating"
  | "rate_low"
  | "rate_high"
  | "experience";

export interface FreelancerSkill {
  name: string;
  level: number;
  yearsOfExperience: number;
}

export interface FreelancerExperience {
  id: ID;
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  description: string;
}

export interface Freelancer {
  id: ID;
  userId: ID;
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  title: string;
  bio: string;
  location: string;
  timezone: string;
  hourlyRate: number;
  level: FreelancerLevel;
  rating: number;
  reviewCount: number;
  /** Alias for reviewCount in mock/seed data */
  reviews: number;
  completedProjects: number;
  availability: "available" | "limited" | "unavailable";
  skills: FreelancerSkill[];
  experience: FreelancerExperience[];
  certifications: import("./mock-data").FreelancerCertification[];
  portfolio: import("./mock-data").FreelancerPortfolioItem[];
  languages: string[];
  verified: boolean;
  featured: boolean;
  joinedAt: string;
  talentScore: number;
  yearsOfExperience: number;
  verificationLevel: VerificationLevel;
}

export interface FreelancerFilters {
  query?: string;
  skills?: string[];
  location?: string;
  minRate?: number;
  maxRate?: number;
  minExperience?: number;
  maxExperience?: number;
  level?: FreelancerLevel;
  availability?: Freelancer["availability"];
  verified?: boolean;
  verificationLevel?: VerificationLevel;
  sortBy?: FreelancerSortBy;
}

export interface SavedSearch {
  id: string;
  name: string;
  filters: FreelancerFilters;
  createdAt: string;
}
