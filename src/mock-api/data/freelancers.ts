import type { Freelancer } from "@/types";
import { mockFreelancers as generatedFreelancers } from "./generated/freelancers.data";

/** Hand-tuned overrides for demo and featured profiles */
const profileOverrides: Record<string, Partial<Freelancer>> = {
  "freelancer-1": {
    userId: "user-2",
    firstName: "Marcus",
    lastName: "Johnson",
    name: "Marcus Johnson",
    email: "marcus.johnson@talentforge.io",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    title: "Senior React Developer",
    bio: "Senior React Developer with 8 years of experience building high-performance web applications for Fortune 500 companies. Specialized in React, TypeScript, Next.js, and design systems. Previously at Stripe and Meta.",
    location: "San Francisco, CA",
    timezone: "America/Los_Angeles",
    hourlyRate: 185,
    level: "expert",
    rating: 4.9,
    reviewCount: 127,
    reviews: 127,
    completedProjects: 89,
    availability: "available",
    talentScore: 96,
    yearsOfExperience: 8,
    verificationLevel: "premium",
    verified: true,
    featured: true,
    skills: [
      { name: "React", level: 98, yearsOfExperience: 8 },
      { name: "TypeScript", level: 95, yearsOfExperience: 6 },
      { name: "Next.js", level: 94, yearsOfExperience: 5 },
      { name: "Node.js", level: 88, yearsOfExperience: 7 },
    ],
    experience: [
      {
        id: "exp-1",
        company: "Stripe",
        role: "Staff Frontend Engineer",
        startDate: "2021-03-01",
        endDate: "2024-06-30",
        description: "Led merchant dashboard rewrite in React 18 + TypeScript.",
      },
      {
        id: "exp-2",
        company: "Meta",
        role: "Senior React Engineer",
        startDate: "2018-01-01",
        endDate: "2021-02-28",
        description: "Built Instagram web features for 2B+ users.",
      },
    ],
    certifications: [
      {
        id: "cert-1-1",
        name: "Meta Frontend Professional",
        issuer: "Meta",
        issuedAt: "2022-06-15",
        credentialUrl: "https://example.com/credentials/marcus-meta",
      },
    ],
    portfolio: [
      {
        id: "port-1-1",
        title: "Stripe Merchant Dashboard",
        description: "Led frontend architecture for merchant analytics dashboard serving 2M+ businesses.",
        imageUrl: "https://picsum.photos/seed/marcus-stripe/640/400",
        projectUrl: "https://stripe.com",
        tags: ["React", "TypeScript", "Next.js"],
        completedAt: "2024-05-01",
      },
      {
        id: "port-1-2",
        title: "Design System Migration",
        description: "Migrated legacy component library to React 18 with 40% bundle size reduction.",
        imageUrl: "https://picsum.photos/seed/marcus-ds/640/400",
        tags: ["React", "Design Systems"],
        completedAt: "2023-11-20",
      },
    ],
    languages: ["English", "Spanish"],
  },
  "freelancer-2": {
    firstName: "Elena",
    lastName: "Vasquez",
    name: "Elena Vasquez",
    title: "Principal Product Designer",
    hourlyRate: 165,
    rating: 4.95,
    reviews: 98,
    reviewCount: 98,
    talentScore: 97,
    yearsOfExperience: 10,
    verificationLevel: "premium",
    featured: true,
    location: "New York, NY",
  },
  "freelancer-3": {
    firstName: "David",
    lastName: "Okonkwo",
    name: "David Okonkwo",
    title: "DevOps & Cloud Architect",
    hourlyRate: 175,
    talentScore: 94,
    yearsOfExperience: 9,
    verificationLevel: "enterprise",
    featured: true,
    location: "Austin, TX",
  },
  "freelancer-4": {
    firstName: "Priya",
    lastName: "Sharma",
    name: "Priya Sharma",
    title: "Senior Data Engineer",
    hourlyRate: 155,
    talentScore: 91,
    yearsOfExperience: 7,
    verificationLevel: "verified",
    location: "Seattle, WA",
  },
  "freelancer-5": {
    firstName: "James",
    lastName: "Mitchell",
    name: "James Mitchell",
    title: "Mobile Engineering Lead",
    hourlyRate: 170,
    talentScore: 93,
    yearsOfExperience: 11,
    verificationLevel: "premium",
    location: "Remote",
  },
  "freelancer-6": {
    firstName: "Yuki",
    lastName: "Tanaka",
    name: "Yuki Tanaka",
    title: "Security Consultant",
    hourlyRate: 195,
    talentScore: 95,
    yearsOfExperience: 12,
    verificationLevel: "enterprise",
    location: "San Francisco, CA",
  },
  "freelancer-8": {
    firstName: "Nina",
    lastName: "Kowalski",
    name: "Nina Kowalski",
    title: "Frontend Performance Engineer",
    hourlyRate: 190,
    talentScore: 92,
    yearsOfExperience: 8,
    verificationLevel: "verified",
    location: "Berlin, Germany",
  },
};

export const mockFreelancers: Freelancer[] = generatedFreelancers.map((f) => {
  const override = profileOverrides[f.id];
  const merged = { ...f, ...override };
  if (override?.firstName && override?.lastName && !override.name) {
    merged.name = `${override.firstName} ${override.lastName}`;
  }
  if (override?.reviews !== undefined) {
    merged.reviewCount = override.reviews;
  }
  return merged;
});

export const mockFreelancerCount = mockFreelancers.length;
