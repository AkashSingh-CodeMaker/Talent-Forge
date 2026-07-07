import type { ID } from "./common";

export type CompanySize = "startup" | "small" | "medium" | "large" | "enterprise";

export interface Company {
  id: ID;
  name: string;
  slug: string;
  logo?: string;
  description: string;
  industry: string;
  size: CompanySize;
  location: string;
  website: string;
  founded: number;
  employeeCount: number;
  activeContracts: number;
  totalSpend: number;
  rating: number;
  verified: boolean;
  contactEmail: string;
  contactName: string;
  joinedAt: string;
}

export interface CompanyFilters {
  query?: string;
  industry?: string;
  size?: CompanySize;
  verified?: boolean;
}
