import {
  filterByQuery,
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import { mockFreelancers } from "../data";
import type {
  Freelancer,
  FreelancerFilters,
  FreelancerSortBy,
  PaginationParams,
} from "@/types";

function sortFreelancers(
  items: Freelancer[],
  sortBy: FreelancerSortBy = "relevance",
  query?: string
): Freelancer[] {
  const sorted = [...items];

  switch (sortBy) {
    case "talent_score":
      return sorted.sort((a, b) => b.talentScore - a.talentScore);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "rate_low":
      return sorted.sort((a, b) => a.hourlyRate - b.hourlyRate);
    case "rate_high":
      return sorted.sort((a, b) => b.hourlyRate - a.hourlyRate);
    case "experience":
      return sorted.sort((a, b) => b.yearsOfExperience - a.yearsOfExperience);
    case "relevance":
    default:
      if (query?.trim()) {
        const q = query.toLowerCase();
        return sorted.sort((a, b) => {
          const score = (f: Freelancer) => {
            let s = 0;
            if (`${f.firstName} ${f.lastName}`.toLowerCase().includes(q)) s += 10;
            if (f.title.toLowerCase().includes(q)) s += 8;
            if (f.skills.some((sk) => sk.name.toLowerCase().includes(q))) s += 6;
            if (f.featured) s += 2;
            return s + f.talentScore / 100;
          };
          return score(b) - score(a);
        });
      }
      return sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.talentScore - a.talentScore;
      });
  }
}

export async function getFreelancers(
  filters: FreelancerFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockFreelancers];

  results = filterByQuery(results, filters.query, [
    "firstName",
    "lastName",
    "title",
    "bio",
    "location",
  ]);

  if (filters.skills?.length) {
    results = results.filter((f) =>
      filters.skills!.every((skill) =>
        f.skills.some((s) =>
          s.name.toLowerCase().includes(skill.toLowerCase())
        )
      )
    );
  }

  if (filters.location && filters.location !== "all") {
    results = results.filter((f) => f.location === filters.location);
  }

  if (filters.level) {
    results = results.filter((f) => f.level === filters.level);
  }

  if (filters.availability) {
    results = results.filter((f) => f.availability === filters.availability);
  }

  if (filters.verificationLevel) {
    results = results.filter(
      (f) => f.verificationLevel === filters.verificationLevel
    );
  }

  if (filters.verified !== undefined) {
    results = results.filter((f) => f.verified === filters.verified);
  }

  if (filters.minRate !== undefined) {
    results = results.filter((f) => f.hourlyRate >= filters.minRate!);
  }

  if (filters.maxRate !== undefined) {
    results = results.filter((f) => f.hourlyRate <= filters.maxRate!);
  }

  if (filters.minExperience !== undefined) {
    results = results.filter(
      (f) => f.yearsOfExperience >= filters.minExperience!
    );
  }

  if (filters.maxExperience !== undefined) {
    results = results.filter(
      (f) => f.yearsOfExperience <= filters.maxExperience!
    );
  }

  results = sortFreelancers(results, filters.sortBy, filters.query);

  return paginate(results, filters.page, filters.limit);
}

export async function getFreelancerById(id: string): Promise<Freelancer> {
  await simulateDelay();
  const freelancer = mockFreelancers.find((f) => f.id === id);
  if (!freelancer) throw new MockApiError("Freelancer not found", 404);
  return freelancer;
}

export async function getFeaturedFreelancers(limit = 3): Promise<Freelancer[]> {
  await simulateDelay(200);
  return mockFreelancers.filter((f) => f.featured).slice(0, limit);
}

export async function getFreelancerSkills(): Promise<string[]> {
  await simulateDelay(100);
  const skills = new Set<string>();
  mockFreelancers.forEach((f) => f.skills.forEach((s) => skills.add(s.name)));
  return Array.from(skills).sort();
}

export async function getFreelancerLocations(): Promise<string[]> {
  await simulateDelay(100);
  return [...new Set(mockFreelancers.map((f) => f.location))].sort();
}

export async function getFreelancerStats() {
  await simulateDelay(100);
  return {
    total: mockFreelancers.length,
    available: mockFreelancers.filter((f) => f.availability === "available")
      .length,
    verified: mockFreelancers.filter((f) => f.verified).length,
    avgRate: Math.round(
      mockFreelancers.reduce((s, f) => s + f.hourlyRate, 0) /
        mockFreelancers.length
    ),
  };
}
