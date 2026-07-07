import type { User } from "@/types";

export const mockUsers: User[] = [
  {
    id: "user-1",
    email: "sarah.chen@stripe.com",
    firstName: "Sarah",
    lastName: "Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    role: "company",
    companyId: "company-1",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2025-06-01T10:00:00Z",
  },
  {
    id: "user-2",
    email: "marcus.johnson@talentforge.io",
    firstName: "Marcus",
    lastName: "Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    role: "freelancer",
    freelancerId: "freelancer-1",
    createdAt: "2023-08-20T10:00:00Z",
    updatedAt: "2025-06-10T10:00:00Z",
  },
  {
    id: "user-3",
    email: "admin@talentforge.io",
    firstName: "Alex",
    lastName: "Rivera",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    role: "admin",
    createdAt: "2023-01-01T10:00:00Z",
    updatedAt: "2025-06-15T10:00:00Z",
  },
];

export const DEMO_CREDENTIALS = {
  email: "sarah.chen@stripe.com",
  password: "demo1234",
};

export const FREELANCER_DEMO_CREDENTIALS = {
  email: "marcus.johnson@talentforge.io",
  password: "demo1234",
};

export const ADMIN_DEMO_CREDENTIALS = {
  email: "admin@talentforge.io",
  password: "demo1234",
};
