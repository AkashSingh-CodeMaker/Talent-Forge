import { simulateDelay } from "../client";
import { mockApplicants } from "../data/applicants";
import {
  mockContracts,
  mockProjects,
} from "../data";
import { mockConversations } from "../data/messages";
import { mockPayments } from "../data/payments";
import type { ActivityItem, ChartDataPoint, DashboardStats } from "@/types";

const DEFAULT_COMPANY_ID = "company-1";

function filterByCompany<T extends { companyId: string }>(
  items: T[],
  companyId: string
) {
  return items.filter((item) => item.companyId === companyId);
}

export async function getDashboardStats(
  companyId = DEFAULT_COMPANY_ID
): Promise<DashboardStats> {
  await simulateDelay();

  const projects = filterByCompany(mockProjects, companyId);
  const contracts = filterByCompany(mockContracts, companyId);
  const payments = filterByCompany(mockPayments, companyId);
  const applicants = filterByCompany(mockApplicants, companyId);
  const conversations = mockConversations.filter(
    (c) => c.companyId === companyId
  );

  const activeContracts = contracts.filter((c) => c.status === "active").length;
  const activeProjects = projects.filter(
    (p) => p.status === "in_progress" || p.status === "review"
  ).length;
  const completedProjects = projects.filter(
    (p) => p.status === "completed"
  ).length;

  const completedPayments = payments.filter((p) => p.status === "completed");
  const totalSpend = completedPayments.reduce((sum, p) => sum + p.amount, 0);

  const pendingApplications = applicants.filter(
    (a) => a.status === "pending" || a.status === "reviewing"
  ).length;

  const unreadMessages = conversations.reduce(
    (sum, c) => sum + c.unreadCount,
    0
  );

  const monthlySpend = payments
    .filter(
      (p) =>
        p.status === "completed" &&
        new Date(p.paidAt ?? p.createdAt).getMonth() === 5
    )
    .reduce((sum, p) => sum + p.amount, 0);

  return {
    totalProjects: projects.length,
    activeContracts,
    totalSpend,
    pendingApplications,
    activeProjects,
    monthlySpend: monthlySpend || 85000,
    unreadMessages,
    completionRate:
      projects.length > 0
        ? Math.round((completedProjects / projects.length) * 100)
        : 0,
  };
}

export async function getRecentActivity(
  companyId = DEFAULT_COMPANY_ID,
  limit = 8
): Promise<ActivityItem[]> {
  await simulateDelay(200);

  const activities: ActivityItem[] = [
    {
      id: "act-1",
      type: "message",
      title: "New message from Marcus Johnson",
      description: "GraphQL schema design ready for review",
      timestamp: "2025-06-15T09:15:00Z",
    },
    {
      id: "act-2",
      type: "payment",
      title: "Payment processing",
      description: "INV-2025-0156 — $25,000 to Marcus Johnson",
      timestamp: "2025-06-10T10:00:00Z",
    },
    {
      id: "act-3",
      type: "project",
      title: "Milestone completed",
      description: "Design System Updates — Payment Dashboard Redesign",
      timestamp: "2025-06-08T14:00:00Z",
    },
    {
      id: "act-4",
      type: "hire",
      title: "New application received",
      description: "Amir Hassan applied for Senior ML Engineer",
      timestamp: "2025-06-14T16:20:00Z",
    },
    {
      id: "act-5",
      type: "contract",
      title: "Contract active",
      description: "Principal Product Designer — Dashboard (Elena Vasquez)",
      timestamp: "2025-06-08T10:00:00Z",
    },
    {
      id: "act-6",
      type: "payment",
      title: "Payment completed",
      description: "INV-2025-0148 — $25,000 to Elena Vasquez",
      timestamp: "2025-05-16T10:00:00Z",
    },
    {
      id: "act-7",
      type: "project",
      title: "Project completed",
      description: "Billing API v2 Migration",
      timestamp: "2025-02-28T17:00:00Z",
    },
    {
      id: "act-8",
      type: "hire",
      title: "Applicant shortlisted",
      description: "Emily Wong — Technical Writer role",
      timestamp: "2025-06-10T11:00:00Z",
    },
  ];

  if (companyId !== DEFAULT_COMPANY_ID) {
    return activities.slice(0, Math.min(limit, 4));
  }

  return activities.slice(0, limit);
}

export async function getSpendChartData(
  companyId = DEFAULT_COMPANY_ID
): Promise<ChartDataPoint[]> {
  await simulateDelay(100);

  if (companyId === "company-1") {
    return [
      { label: "Jan", value: 32000 },
      { label: "Feb", value: 45000 },
      { label: "Mar", value: 58000 },
      { label: "Apr", value: 52000 },
      { label: "May", value: 65000 },
      { label: "Jun", value: 85000 },
    ];
  }

  return [
    { label: "Jan", value: 18000 },
    { label: "Feb", value: 24000 },
    { label: "Mar", value: 31000 },
    { label: "Apr", value: 28000 },
    { label: "May", value: 35000 },
    { label: "Jun", value: 42000 },
  ];
}

export interface HiringChartSeries {
  label: string;
  data: ChartDataPoint[];
}

export async function getHiringChartData(
  companyId = DEFAULT_COMPANY_ID
): Promise<HiringChartSeries[]> {
  await simulateDelay(100);

  if (companyId === "company-1") {
    return [
      {
        label: "Applications",
        data: [
          { label: "Jan", value: 8 },
          { label: "Feb", value: 12 },
          { label: "Mar", value: 15 },
          { label: "Apr", value: 10 },
          { label: "May", value: 18 },
          { label: "Jun", value: 22 },
        ],
      },
      {
        label: "Interviews",
        data: [
          { label: "Jan", value: 3 },
          { label: "Feb", value: 5 },
          { label: "Mar", value: 6 },
          { label: "Apr", value: 4 },
          { label: "May", value: 7 },
          { label: "Jun", value: 9 },
        ],
      },
      {
        label: "Hires",
        data: [
          { label: "Jan", value: 1 },
          { label: "Feb", value: 2 },
          { label: "Mar", value: 2 },
          { label: "Apr", value: 1 },
          { label: "May", value: 3 },
          { label: "Jun", value: 2 },
        ],
      },
    ];
  }

  return [
    {
      label: "Applications",
      data: [
        { label: "Jan", value: 4 },
        { label: "Feb", value: 6 },
        { label: "Mar", value: 8 },
        { label: "Apr", value: 5 },
        { label: "May", value: 9 },
        { label: "Jun", value: 11 },
      ],
    },
    {
      label: "Interviews",
      data: [
        { label: "Jan", value: 2 },
        { label: "Feb", value: 3 },
        { label: "Mar", value: 4 },
        { label: "Apr", value: 2 },
        { label: "May", value: 4 },
        { label: "Jun", value: 5 },
      ],
    },
    {
      label: "Hires",
      data: [
        { label: "Jan", value: 1 },
        { label: "Feb", value: 1 },
        { label: "Mar", value: 1 },
        { label: "Apr", value: 0 },
        { label: "May", value: 2 },
        { label: "Jun", value: 1 },
      ],
    },
  ];
}

export async function getProjectsChartData(
  companyId = DEFAULT_COMPANY_ID
): Promise<ChartDataPoint[]> {
  await simulateDelay(100);
  const projects = filterByCompany(mockProjects, companyId);

  const statusCounts: Record<string, number> = {
    Planning: 0,
    "In Progress": 0,
    Review: 0,
    Completed: 0,
    "On Hold": 0,
  };

  for (const p of projects) {
    switch (p.status) {
      case "planning":
        statusCounts.Planning++;
        break;
      case "in_progress":
        statusCounts["In Progress"]++;
        break;
      case "review":
        statusCounts.Review++;
        break;
      case "completed":
        statusCounts.Completed++;
        break;
      case "on_hold":
        statusCounts["On Hold"]++;
        break;
    }
  }

  return Object.entries(statusCounts)
    .filter(([, value]) => value > 0)
    .map(([label, value]) => ({ label, value }));
}
