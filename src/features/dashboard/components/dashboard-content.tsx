"use client";

import Link from "next/link";
import {
  CreditCard,
  FileText,
  FolderKanban,
  UserPlus,
  ArrowRight,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  useDashboardStats,
  useRecentActivity,
  useSpendChartData,
  useHiringChartData,
  useApplicants,
  useActiveContracts,
} from "@/hooks/use-api";
import { formatCurrency, formatRelativeTime } from "@/lib/format";
import { StatCard, PageLoader } from "@/components/shared";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useUser } from "@/stores/auth-store";
import {
  SpendingAnalyticsChart,
  HiringAnalyticsChart,
} from "./analytics-charts";
import { StatusBadge } from "@/components/shared/status-badge";

const activityIcons: Record<string, string> = {
  message: "💬",
  payment: "💳",
  project: "📁",
  contract: "📄",
  hire: "👤",
};

export function DashboardContent() {
  const user = useUser();
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: activity, isLoading: activityLoading } = useRecentActivity();
  const { data: spendData } = useSpendChartData();
  const { data: hiringData } = useHiringChartData();
  const { data: recentApplicants } = useApplicants({ limit: 8 });
  const pendingApplicants = recentApplicants?.data.filter(
    (a) => a.status === "pending" || a.status === "reviewing"
  ).slice(0, 4);
  const { data: activeContracts } = useActiveContracts(3);

  if (statsLoading) return <PageLoader />;

  const greeting = getGreeting();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-brand-subtle/30 p-6 sm:p-8">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-brand-gradient opacity-10 blur-3xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-body-sm text-muted-foreground">{greeting}</p>
            <h1 className="text-heading-lg font-bold tracking-tight">
              {user?.firstName ?? "Welcome"} — Employer Dashboard
            </h1>
            <p className="mt-1 text-body-sm text-muted-foreground">
              Manage projects, contracts, hiring, and spend across your
              freelance workforce
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link href="/applicants">
                <UserPlus className="mr-2 h-4 w-4" />
                Review Applicants
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/projects">
                <FolderKanban className="mr-2 h-4 w-4" />
                View Projects
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Projects"
          value={stats?.totalProjects ?? 0}
          icon={FolderKanban}
          trend={{ value: 14, label: "vs last quarter" }}
        />
        <StatCard
          title="Active Contracts"
          value={stats?.activeContracts ?? 0}
          icon={FileText}
          trend={{ value: 8, label: "vs last month" }}
        />
        <StatCard
          title="Total Spend"
          value={formatCurrency(stats?.totalSpend ?? 0)}
          icon={CreditCard}
          trend={{ value: 22, label: "YTD growth" }}
        />
        <StatCard
          title="Pending Applications"
          value={stats?.pendingApplications ?? 0}
          icon={UserPlus}
          description="Awaiting review"
        />
      </div>

      {/* Analytics Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="glass" className="overflow-hidden">
          <CardHeader className="border-b border-border-subtle bg-surface/30">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-heading-sm">
                <TrendingUp className="h-4 w-4 text-brand-purple-400" />
                Spending Analytics
              </CardTitle>
              <Badge variant="secondary">Last 6 months</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {spendData ? (
              <SpendingAnalyticsChart data={spendData} />
            ) : (
              <div className="h-48 animate-pulse rounded-lg bg-muted/30" />
            )}
            <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4 text-body-sm">
              <span className="text-muted-foreground">Monthly spend</span>
              <span className="font-semibold">
                {formatCurrency(stats?.monthlySpend ?? 0)}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass" className="overflow-hidden">
          <CardHeader className="border-b border-border-subtle bg-surface/30">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-heading-sm">
                <Users className="h-4 w-4 text-brand-purple-400" />
                Hiring Analytics
              </CardTitle>
              <Badge variant="secondary">Applications · Interviews · Hires</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {hiringData ? (
              <HiringAnalyticsChart series={hiringData} />
            ) : (
              <div className="h-48 animate-pulse rounded-lg bg-muted/30" />
            )}
            <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4 text-body-sm">
              <span className="text-muted-foreground">Completion rate</span>
              <span className="font-semibold">{stats?.completionRate ?? 0}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom panels */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <Card variant="glass" className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border-subtle">
            <CardTitle className="text-heading-sm">Recent Activity</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/messages">
                View all
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {activityLoading ? (
              <div className="p-6">
                <PageLoader />
              </div>
            ) : (
              <div className="divide-y divide-border-subtle">
                {activity?.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-start gap-3 px-6 py-4"
                  >
                    <span className="mt-0.5 text-base" aria-hidden>
                      {activityIcons[item.type] ?? "•"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-body-sm font-medium">{item.title}</p>
                      <p className="truncate text-body-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 text-caption text-muted-foreground">
                      {formatRelativeTime(item.timestamp)}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sidebar panels */}
        <div className="space-y-6">
          {/* Pending Applicants */}
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border-subtle pb-3">
              <CardTitle className="text-heading-sm">Pending Applicants</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/applicants">
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {pendingApplicants?.length === 0 ? (
                <p className="py-4 text-center text-body-sm text-muted-foreground">
                  No pending applications
                </p>
              ) : (
                pendingApplicants?.map((applicant) => (
                  <div
                    key={applicant.id}
                    className="flex items-center gap-3 rounded-lg border border-border-subtle p-3"
                  >
                    <img
                      src={applicant.avatar}
                      alt=""
                      className="h-9 w-9 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-body-sm font-medium">
                        {applicant.firstName} {applicant.lastName}
                      </p>
                      <p className="truncate text-caption text-muted-foreground">
                        {applicant.roleTitle}
                      </p>
                    </div>
                    <Badge variant="warning" className="shrink-0 text-caption">
                      New
                    </Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Active Contracts */}
          <Card variant="glass">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border-subtle pb-3">
              <CardTitle className="text-heading-sm">Active Contracts</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/contracts">
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {activeContracts?.map((contract) => (
                <Link
                  key={contract.id}
                  href={`/contracts/${contract.id}`}
                  className="block rounded-lg border border-border-subtle p-3 transition-colors hover:bg-muted/30"
                >
                  <p className="truncate text-body-sm font-medium">
                    {contract.title}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-caption text-muted-foreground">
                      {contract.freelancerName}
                    </span>
                    <StatusBadge status={contract.status} />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
