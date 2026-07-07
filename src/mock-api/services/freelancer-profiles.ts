import { MockApiError, simulateDelay } from "../client";
import { getProfileForFreelancer } from "../data/freelancer-profiles";
import { mockFreelancers } from "../data/freelancers";
import type { FreelancerProfile } from "@/types";

function buildDefaultProfile(
  base: (typeof mockFreelancers)[0]
): FreelancerProfile {
  return {
    ...base,
    coverImage:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&h=400&fit=crop",
    talentScore: base.talentScore,
    yearsOfExperience: base.yearsOfExperience,
    summary: base.bio,
    responseTime: "< 4 hours",
    successRate: 95,
    repeatClients: Math.round(base.completedProjects * 0.6),
    portfolio: [],
    caseStudies: [],
    certifications: [],
    reviews: [],
    achievements: [],
    education: [],
    languageProficiency: base.languages.map((lang) => ({
      language: lang,
      level: "professional" as const,
    })),
  };
}

export async function getFreelancerProfile(id: string): Promise<FreelancerProfile> {
  await simulateDelay();

  const enriched = getProfileForFreelancer(id);
  if (enriched) return enriched;

  const base = mockFreelancers.find((f) => f.id === id);
  if (!base) throw new MockApiError("Freelancer not found", 404);

  return buildDefaultProfile(base);
}
