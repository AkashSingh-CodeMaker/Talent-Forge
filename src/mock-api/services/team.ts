import {
  filterByQuery,
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import { mockTeamMembers } from "../data/team-members";
import type {
  PaginationParams,
  TeamMember,
  TeamMemberFilters,
} from "@/types";

export async function getTeamMembers(
  filters: TeamMemberFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockTeamMembers];

  results = filterByQuery(results, filters.query, [
    "firstName",
    "lastName",
    "email",
    "department",
  ]);

  if (filters.companyId) {
    results = results.filter((m) => m.companyId === filters.companyId);
  }

  if (filters.role) {
    results = results.filter((m) => m.role === filters.role);
  }

  if (filters.status) {
    results = results.filter((m) => m.status === filters.status);
  }

  results.sort(
    (a, b) =>
      new Date(a.joinedAt).getTime() - new Date(b.joinedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getTeamMemberById(id: string): Promise<TeamMember> {
  await simulateDelay();
  const member = mockTeamMembers.find((m) => m.id === id);
  if (!member) throw new MockApiError("Team member not found", 404);
  return member;
}

export async function getTeamStats(companyId: string) {
  await simulateDelay(100);
  const members = mockTeamMembers.filter((m) => m.companyId === companyId);
  return {
    total: members.length,
    active: members.filter((m) => m.status === "active").length,
    invited: members.filter((m) => m.status === "invited").length,
    departments: [...new Set(members.map((m) => m.department))].length,
  };
}
