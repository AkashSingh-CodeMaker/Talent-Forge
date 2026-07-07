/**
 * TalentForge mock data entity types and generation constants.
 * Seed scripts produce arrays conforming to these shapes.
 */

import type { ID } from "./common";
import type { Company } from "./company";
import type { Contract } from "./contract";
import type { Freelancer } from "./freelancer";
import type { Message, Conversation } from "./message";
import type { Payment } from "./payment";
import type { Project } from "./project";

export const MOCK_DATA_COUNTS = {
  freelancers: 100,
  companies: 20,
  projects: 50,
  contracts: 100,
  messages: 500,
  transactions: 200,
  conversations: 60,
} as const;

export interface FreelancerCertification {
  id: ID;
  name: string;
  issuer: string;
  issuedAt: string;
  expiresAt?: string;
  credentialUrl?: string;
}

export interface FreelancerPortfolioItem {
  id: ID;
  title: string;
  description: string;
  imageUrl?: string;
  projectUrl?: string;
  tags: string[];
  completedAt: string;
}

/** Full freelancer profile used in mock seed data */
export interface FreelancerMockEntity extends Freelancer {
  name: string;
  reviews: number;
  certifications: FreelancerCertification[];
  portfolio: FreelancerPortfolioItem[];
}

export interface CompanyMockEntity extends Company {}

export interface ProjectMockEntity extends Project {}

export interface ContractMockEntity extends Contract {}

export interface MessageMockEntity extends Message {}

export interface PaymentMockEntity extends Payment {}

export interface ConversationMockEntity extends Conversation {}

export interface TalentForgeMockDataset {
  freelancers: FreelancerMockEntity[];
  companies: CompanyMockEntity[];
  projects: ProjectMockEntity[];
  contracts: ContractMockEntity[];
  messages: MessageMockEntity[];
  conversations: ConversationMockEntity[];
  payments: PaymentMockEntity[];
}

export type MockEntityName = keyof TalentForgeMockDataset;
