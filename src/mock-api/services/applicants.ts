import {
  filterByQuery,
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import { mockApplicants } from "../data/applicants";
import type {
  Applicant,
  ApplicantFilters,
  ApplicationStatus,
  PaginationParams,
} from "@/types";

export async function getApplicants(
  filters: ApplicantFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockApplicants];

  results = filterByQuery(results, filters.query, [
    "firstName",
    "lastName",
    "title",
    "roleTitle",
    "email",
    "location",
  ]);

  if (filters.companyId) {
    results = results.filter((a) => a.companyId === filters.companyId);
  }

  if (filters.status) {
    results = results.filter((a) => a.status === filters.status);
  }

  if (filters.projectId) {
    results = results.filter((a) => a.projectId === filters.projectId);
  }

  results.sort(
    (a, b) =>
      new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getApplicantById(id: string): Promise<Applicant> {
  await simulateDelay();
  const applicant = mockApplicants.find((a) => a.id === id);
  if (!applicant) throw new MockApiError("Applicant not found", 404);
  return applicant;
}

export async function getApplicantStats(companyId: string) {
  await simulateDelay(100);
  const companyApplicants = mockApplicants.filter(
    (a) => a.companyId === companyId
  );
  const pending = companyApplicants.filter(
    (a) => a.status === "pending" || a.status === "reviewing"
  ).length;

  const byStatus = (["pending", "reviewing", "shortlisted", "interview", "rejected", "hired"] as ApplicationStatus[]).reduce(
    (acc, status) => {
      acc[status] = companyApplicants.filter((a) => a.status === status).length;
      return acc;
    },
    {} as Record<ApplicationStatus, number>
  );

  return {
    total: companyApplicants.length,
    pending,
    byStatus,
  };
}

export async function updateApplicantStatus(
  id: string,
  status: ApplicationStatus
): Promise<Applicant> {
  await simulateDelay(200);
  const applicant = mockApplicants.find((a) => a.id === id);
  if (!applicant) throw new MockApiError("Applicant not found", 404);
  applicant.status = status;
  return applicant;
}
