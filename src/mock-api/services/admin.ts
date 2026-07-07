import {
  filterByQuery,
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import {
  adminAnalytics,
  adminCompanies,
  adminContracts,
  adminPayments,
  adminPlatformUsers,
  adminReports,
  fraudAlerts,
  getAdminOverviewStats,
  verificationRequests,
} from "../data/admin";
import type {
  AdminAnalytics,
  AdminCompanyRecord,
  AdminContractRecord,
  AdminFilters,
  AdminOverviewStats,
  AdminPaymentRecord,
  AdminReport,
  AdminUserRecord,
  FraudAlert,
  PaginationParams,
  VerificationRequest,
} from "@/types";

export async function getOverviewStats(): Promise<AdminOverviewStats> {
  await simulateDelay(150);
  return getAdminOverviewStats();
}

export async function getAdminUsers(
  filters: AdminFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...adminPlatformUsers];

  if (filters.query) {
    results = filterByQuery(results, filters.query, [
      "email",
      "firstName",
      "lastName",
      "companyName",
    ]);
  }

  if (filters.role) {
    results = results.filter((u) => u.role === filters.role);
  }

  if (filters.status) {
    results = results.filter((u) => u.status === filters.status);
  }

  results.sort(
    (a, b) =>
      new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getAdminUserById(id: string): Promise<AdminUserRecord> {
  await simulateDelay();
  const user = adminPlatformUsers.find((u) => u.id === id);
  if (!user) throw new MockApiError("User not found", 404);
  return user;
}

export async function getAdminCompanies(
  filters: AdminFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...adminCompanies];

  if (filters.query) {
    results = filterByQuery(results, filters.query, [
      "name",
      "industry",
      "contactEmail",
      "location",
    ]);
  }

  if (filters.status) {
    results = results.filter((c) => c.status === filters.status);
  }

  results.sort((a, b) => b.totalSpend - a.totalSpend);

  return paginate(results, filters.page, filters.limit);
}

export async function getAdminContracts(
  filters: AdminFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...adminContracts];

  if (filters.query) {
    results = filterByQuery(results, filters.query, [
      "title",
      "companyName",
      "freelancerName",
    ]);
  }

  if (filters.status) {
    results = results.filter((c) => c.status === filters.status);
  }

  results.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getAdminPayments(
  filters: AdminFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...adminPayments];

  if (filters.query) {
    results = filterByQuery(results, filters.query, [
      "invoiceNumber",
      "companyName",
      "freelancerName",
    ]);
  }

  if (filters.status) {
    results = results.filter((p) => p.status === filters.status);
  }

  results.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getAdminReports(): Promise<AdminReport[]> {
  await simulateDelay(200);
  return [...adminReports];
}

export async function getAdminAnalytics(): Promise<AdminAnalytics> {
  await simulateDelay(200);
  return adminAnalytics;
}

export async function getFraudAlerts(
  filters: AdminFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...fraudAlerts];

  if (filters.query) {
    results = filterByQuery(results, filters.query, [
      "title",
      "description",
      "entityName",
    ]);
  }

  if (filters.severity) {
    results = results.filter((f) => f.severity === filters.severity);
  }

  if (filters.status) {
    results = results.filter((f) => f.status === filters.status);
  }

  results.sort(
    (a, b) =>
      new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getVerificationRequests(
  filters: AdminFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...verificationRequests];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (v) =>
        v.submitterName.toLowerCase().includes(q) ||
        v.submitterEmail.toLowerCase().includes(q)
    );
  }

  if (filters.status) {
    results = results.filter((v) => v.status === filters.status);
  }

  if (filters.type) {
    results = results.filter((v) => v.type === filters.type);
  }

  results.sort(
    (a, b) =>
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function updateVerificationStatus(
  id: string,
  status: "approved" | "rejected"
): Promise<VerificationRequest> {
  await simulateDelay(300);
  const req = verificationRequests.find((v) => v.id === id);
  if (!req) throw new MockApiError("Verification request not found", 404);
  req.status = status;
  req.reviewedAt = new Date().toISOString();
  req.reviewedBy = "Alex Rivera";
  return req;
}
