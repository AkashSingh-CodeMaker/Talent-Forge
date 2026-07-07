import type { Freelancer } from "./freelancer";
import type { ID } from "./common";

export interface PortfolioItem {
  id: ID;
  title: string;
  description: string;
  image: string;
  tags: string[];
  url?: string;
  year: number;
}

export interface CaseStudy {
  id: ID;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  metrics: { label: string; value: string }[];
  duration: string;
  technologies: string[];
}

export interface Certification {
  id: ID;
  name: string;
  issuer: string;
  issuedDate: string;
  expiryDate?: string;
  credentialId?: string;
  logo?: string;
}

export interface ProfileReview {
  id: ID;
  clientName: string;
  clientRole: string;
  company: string;
  companyLogo?: string;
  rating: number;
  comment: string;
  projectTitle: string;
  date: string;
}

export interface Achievement {
  id: ID;
  title: string;
  description: string;
  icon: string;
  date: string;
}

export interface Education {
  id: ID;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number;
  description?: string;
}

export interface LanguageProficiency {
  language: string;
  level: "native" | "fluent" | "professional" | "conversational";
}

export interface FreelancerProfile
  extends Omit<Freelancer, "reviews" | "certifications" | "portfolio"> {
  coverImage: string;
  talentScore: number;
  yearsOfExperience: number;
  summary: string;
  portfolio: PortfolioItem[];
  caseStudies: CaseStudy[];
  certifications: Certification[];
  reviews: ProfileReview[];
  achievements: Achievement[];
  education: Education[];
  languageProficiency: LanguageProficiency[];
  responseTime: string;
  successRate: number;
  repeatClients: number;
}
