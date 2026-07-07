import {
  filterByQuery,
  paginate,
  simulateDelay,
} from "../client";
import { mockFreelancerApplications } from "../data/freelancer-applications";
import type {
  ApplicationStatus,
  FreelancerApplicationFilters,
  PaginationParams,
} from "@/types";

export async function getFreelancerApplications(
  filters: FreelancerApplicationFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockFreelancerApplications];

  results = filterByQuery(results, filters.query, [
    "roleTitle",
    "companyName",
    "projectTitle",
    "coverLetter",
  ]);

  if (filters.freelancerId) {
    results = results.filter((a) => a.freelancerId === filters.freelancerId);
  }

  if (filters.status) {
    results = results.filter((a) => a.status === filters.status);
  }

  results.sort(
    (a, b) =>
      new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getFreelancerApplicationStats(freelancerId: string) {
  await simulateDelay(100);
  const apps = mockFreelancerApplications.filter(
    (a) => a.freelancerId === freelancerId
  );

  const byStatus = (
    [
      "pending",
      "reviewing",
      "shortlisted",
      "interview",
      "rejected",
      "hired",
    ] as ApplicationStatus[]
  ).reduce(
    (acc, status) => {
      acc[status] = apps.filter((a) => a.status === status).length;
      return acc;
    },
    {} as Record<ApplicationStatus, number>
  );

  return {
    total: apps.length,
    pending: apps.filter(
      (a) =>
        a.status === "pending" ||
        a.status === "reviewing" ||
        a.status === "shortlisted"
    ).length,
    byStatus,
  };
}
