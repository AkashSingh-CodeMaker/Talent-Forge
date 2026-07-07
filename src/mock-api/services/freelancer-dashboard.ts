import { simulateDelay } from "../client";
import { mockFreelancerApplications } from "../data/freelancer-applications";
import { mockContracts } from "../data/contracts";
import { mockPayments } from "../data/payments";
import { mockConversations } from "../data/messages";
import { getProfileForFreelancer } from "../data/freelancer-profiles";
import { mockFreelancers } from "../data/freelancers";
import type {
  ActivityItem,
  ChartDataPoint,
  FreelancerDashboardStats,
  ProfileStrengthBreakdown,
} from "@/types";

const DEFAULT_FREELANCER_ID = "freelancer-1";

function filterByFreelancer<T extends { freelancerId: string }>(
  items: T[],
  freelancerId: string
) {
  return items.filter((item) => item.freelancerId === freelancerId);
}

function computeProfileStrength(freelancerId: string): {
  score: number;
  breakdown: ProfileStrengthBreakdown[];
} {
  const profile = getProfileForFreelancer(freelancerId);
  const base = mockFreelancers.find((f) => f.id === freelancerId);

  const breakdown: ProfileStrengthBreakdown[] = [
    {
      label: "Profile photo",
      completed: !!(profile?.avatar ?? base?.avatar),
      weight: 10,
    },
    {
      label: "Professional summary",
      completed: !!(profile?.summary && profile.summary.length > 100),
      weight: 15,
    },
    {
      label: "Skills (5+)",
      completed: (profile?.skills.length ?? base?.skills.length ?? 0) >= 5,
      weight: 15,
    },
    {
      label: "Work experience",
      completed: (profile?.experience.length ?? 0) >= 2,
      weight: 15,
    },
    {
      label: "Portfolio items",
      completed: (profile?.portfolio.length ?? 0) >= 2,
      weight: 20,
    },
    {
      label: "Certifications",
      completed: (profile?.certifications.length ?? 0) >= 1,
      weight: 10,
    },
    {
      label: "Client reviews",
      completed: (profile?.reviews.length ?? 0) >= 3,
      weight: 10,
    },
    {
      label: "Verified identity",
      completed: !!(profile?.verified ?? base?.verified),
      weight: 5,
    },
  ];

  const score = breakdown.reduce(
    (sum, item) => sum + (item.completed ? item.weight : 0),
    0
  );

  return { score, breakdown };
}

export async function getFreelancerDashboardStats(
  freelancerId = DEFAULT_FREELANCER_ID
): Promise<FreelancerDashboardStats> {
  await simulateDelay();

  const contracts = filterByFreelancer(mockContracts, freelancerId);
  const payments = filterByFreelancer(mockPayments, freelancerId);
  const applications = mockFreelancerApplications.filter(
    (a) => a.freelancerId === freelancerId
  );
  const base = mockFreelancers.find((f) => f.id === freelancerId);

  const userId = base?.userId ?? "user-2";
  const conversations = mockConversations.filter((c) =>
    c.participants.some((p) => p.id === userId || p.id === freelancerId)
  );

  const activeContracts = contracts.filter((c) => c.status === "active").length;
  const pendingApplications = applications.filter(
    (a) =>
      a.status === "pending" ||
      a.status === "reviewing" ||
      a.status === "shortlisted"
  ).length;

  const completedPayments = payments.filter((p) => p.status === "completed");
  const totalEarned = completedPayments.reduce((sum, p) => sum + p.netAmount, 0);

  const monthlyEarnings = payments
    .filter(
      (p) =>
        p.status === "completed" &&
        new Date(p.paidAt ?? p.createdAt).getMonth() === 5
    )
    .reduce((sum, p) => sum + p.netAmount, 0);

  const { score: profileStrength } = computeProfileStrength(freelancerId);

  const completedContracts = contracts.filter(
    (c) => c.status === "completed"
  ).length;

  return {
    monthlyEarnings: monthlyEarnings || 42750,
    activeContracts,
    pendingApplications,
    profileStrength,
    talentScore: base?.talentScore ?? 85,
    totalEarned,
    unreadMessages: conversations.reduce((sum, c) => sum + c.unreadCount, 0),
    completionRate:
      contracts.length > 0
        ? Math.round((completedContracts / contracts.length) * 100)
        : 0,
  };
}

export async function getProfileStrengthBreakdown(
  freelancerId = DEFAULT_FREELANCER_ID
): Promise<ProfileStrengthBreakdown[]> {
  await simulateDelay(100);
  return computeProfileStrength(freelancerId).breakdown;
}

export async function getFreelancerEarningsChart(
  freelancerId = DEFAULT_FREELANCER_ID
): Promise<ChartDataPoint[]> {
  await simulateDelay(100);

  if (freelancerId === "freelancer-1") {
    return [
      { label: "Jan", value: 28500 },
      { label: "Feb", value: 35200 },
      { label: "Mar", value: 41800 },
      { label: "Apr", value: 38900 },
      { label: "May", value: 44250 },
      { label: "Jun", value: 42750 },
    ];
  }

  return [
    { label: "Jan", value: 12000 },
    { label: "Feb", value: 15500 },
    { label: "Mar", value: 18200 },
    { label: "Apr", value: 16800 },
    { label: "May", value: 21000 },
    { label: "Jun", value: 19500 },
  ];
}

export async function getFreelancerActivityChart(
  freelancerId = DEFAULT_FREELANCER_ID
): Promise<ChartDataPoint[]> {
  await simulateDelay(100);

  if (freelancerId === "freelancer-1") {
    return [
      { label: "Jan", value: 152 },
      { label: "Feb", value: 168 },
      { label: "Mar", value: 175 },
      { label: "Apr", value: 160 },
      { label: "May", value: 172 },
      { label: "Jun", value: 148 },
    ];
  }

  return [
    { label: "Jan", value: 80 },
    { label: "Feb", value: 95 },
    { label: "Mar", value: 110 },
    { label: "Apr", value: 88 },
    { label: "May", value: 102 },
    { label: "Jun", value: 96 },
  ];
}

export async function getFreelancerRecentActivity(
  freelancerId = DEFAULT_FREELANCER_ID,
  limit = 8
): Promise<ActivityItem[]> {
  await simulateDelay(200);

  const activities: ActivityItem[] = [
    {
      id: "fact-1",
      type: "message",
      title: "Message from Sarah Chen",
      description: "GraphQL schema approved — migration kickoff next week",
      timestamp: "2025-06-15T09:15:00Z",
    },
    {
      id: "fact-2",
      type: "payment",
      title: "Payment received",
      description: "INV-2025-0142 — $19,000 from Stripe",
      timestamp: "2025-06-03T10:00:00Z",
    },
    {
      id: "fact-3",
      type: "hire",
      title: "Interview scheduled",
      description: "Vercel — Staff Frontend Engineer role",
      timestamp: "2025-06-10T14:00:00Z",
    },
    {
      id: "fact-4",
      type: "project",
      title: "Milestone submitted",
      description: "Core Migration — API Gateway Migration",
      timestamp: "2025-06-08T16:00:00Z",
    },
    {
      id: "fact-5",
      type: "contract",
      title: "Contract active",
      description: "Senior Full-Stack Engineer — Stripe",
      timestamp: "2025-01-15T10:00:00Z",
    },
    {
      id: "fact-6",
      type: "hire",
      title: "Application shortlisted",
      description: "Notion — React Architect position",
      timestamp: "2025-06-06T11:00:00Z",
    },
    {
      id: "fact-7",
      type: "payment",
      title: "Payment processing",
      description: "INV-2025-0156 — $23,750 expected Jun 18",
      timestamp: "2025-06-10T10:00:00Z",
    },
    {
      id: "fact-8",
      type: "message",
      title: "New review received",
      description: "5-star review from Stripe engineering team",
      timestamp: "2025-06-01T09:00:00Z",
    },
  ];

  if (freelancerId !== DEFAULT_FREELANCER_ID) {
    return activities.slice(0, 4);
  }

  return activities.slice(0, limit);
}
