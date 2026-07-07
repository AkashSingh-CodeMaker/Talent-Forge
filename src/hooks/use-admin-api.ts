"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "@/mock-api";
import type { AdminFilters, PaginationParams } from "@/types";

export const adminQueryKeys = {
  overview: ["admin", "overview"] as const,
  users: (filters?: AdminFilters & PaginationParams) =>
    ["admin", "users", filters] as const,
  companies: (filters?: AdminFilters & PaginationParams) =>
    ["admin", "companies", filters] as const,
  contracts: (filters?: AdminFilters & PaginationParams) =>
    ["admin", "contracts", filters] as const,
  payments: (filters?: AdminFilters & PaginationParams) =>
    ["admin", "payments", filters] as const,
  reports: ["admin", "reports"] as const,
  analytics: ["admin", "analytics"] as const,
  fraud: (filters?: AdminFilters & PaginationParams) =>
    ["admin", "fraud", filters] as const,
  verifications: (filters?: AdminFilters & PaginationParams) =>
    ["admin", "verifications", filters] as const,
};

export function useAdminOverview() {
  return useQuery({
    queryKey: adminQueryKeys.overview,
    queryFn: () => adminApi.getOverviewStats(),
  });
}

export function useAdminUsers(filters?: AdminFilters & PaginationParams) {
  return useQuery({
    queryKey: adminQueryKeys.users(filters),
    queryFn: () => adminApi.getAdminUsers(filters),
  });
}

export function useAdminCompanies(filters?: AdminFilters & PaginationParams) {
  return useQuery({
    queryKey: adminQueryKeys.companies(filters),
    queryFn: () => adminApi.getAdminCompanies(filters),
  });
}

export function useAdminContracts(filters?: AdminFilters & PaginationParams) {
  return useQuery({
    queryKey: adminQueryKeys.contracts(filters),
    queryFn: () => adminApi.getAdminContracts(filters),
  });
}

export function useAdminPayments(filters?: AdminFilters & PaginationParams) {
  return useQuery({
    queryKey: adminQueryKeys.payments(filters),
    queryFn: () => adminApi.getAdminPayments(filters),
  });
}

export function useAdminReports() {
  return useQuery({
    queryKey: adminQueryKeys.reports,
    queryFn: () => adminApi.getAdminReports(),
  });
}

export function useAdminAnalytics() {
  return useQuery({
    queryKey: adminQueryKeys.analytics,
    queryFn: () => adminApi.getAdminAnalytics(),
  });
}

export function useFraudAlerts(filters?: AdminFilters & PaginationParams) {
  return useQuery({
    queryKey: adminQueryKeys.fraud(filters),
    queryFn: () => adminApi.getFraudAlerts(filters),
  });
}

export function useVerificationRequests(
  filters?: AdminFilters & PaginationParams
) {
  return useQuery({
    queryKey: adminQueryKeys.verifications(filters),
    queryFn: () => adminApi.getVerificationRequests(filters),
  });
}

export function useUpdateVerification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "approved" | "rejected";
    }) => adminApi.updateVerificationStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: adminQueryKeys.verifications(),
      });
      queryClient.invalidateQueries({ queryKey: adminQueryKeys.overview });
    },
  });
}
