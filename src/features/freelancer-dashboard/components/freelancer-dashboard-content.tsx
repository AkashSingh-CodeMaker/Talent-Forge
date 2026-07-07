"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CreditCard,
  FileText,
  Send,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  useFreelancerDashboardStats,
  useFreelancerEarningsChart,
  useFreelancerActivityChart,
  useFreelancerRecentActivity,
  useProfileStrengthBreakdown,
  useActiveContracts,
} from "@/hooks/use-api";
import { formatCurrency, formatRelativeTime } from "@/lib/format";
import { StatCard, PageLoader } from "@/components/shared";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useUser } from "@/stores/auth-store";
import { SpendingAnalyticsChart } from "@/features/dashboard/components/analytics-charts";
import { AnalyticsBarChart } from "./freelancer-analytics-charts";
import { StatusBadge } from "@/components/shared/status-badge";

const activityIcons: Record<string, string> = {
  message: "💬",
  payment: "💳",
  project: "📁",
  contract: "📄",
  hire: "📨",
};

export function FreelancerDashboardContent() {
  const user = useUser();
  const { data: stats, isLoading } = useFreelancerDashboardStats();
  const { data: earningsData } = useFreelancerEarningsChart();
  const { data: hoursData } = useFreelancerActivityChart();
  const { data: activity, isLoading: activityLoading } =
    useFreelancerRecentActivity();
  const { data: profileStrength } = useProfileStrengthBreakdown();
  const { data: activeContracts } = useActiveContracts(3);

  if (isLoading) return <PageLoader />;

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
              {user?.firstName ?? "Welcome"} — Freelancer Dashboard
            </h1>
            <p className="mt-1 text-body-sm text-muted-foreground">
              Track earnings, contracts, applications, and profile performance
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link href="/applications">
                <Send className="mr-2 h-4 w-4" />
                My Applications
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/profile">
                <Briefcase className="mr-2 h-4 w-4" />
                Edit Profile
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* KPI widgets */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          title="Monthly Earnings"
          value={formatCurrency(stats?.monthlyEarnings ?? 0)}
          icon={CreditCard}
          trend={{ value: 12, label: "vs last month" }}
        />
        <StatCard
          title="Active Contracts"
          value={stats?.activeContracts ?? 0}
          icon={FileText}
        />
        <StatCard
          title="Pending Applications"
          value={stats?.pendingApplications ?? 0}
          icon={Send}
          description="Awaiting response"
        />
        <StatCard
          title="Profile Strength"
          value={`${stats?.profileStrength ?? 0}%`}
          icon={Sparkles}
          description={
            (stats?.profileStrength ?? 0) < 100
              ? "Complete your profile"
              : "Profile complete"
          }
        />
        <StatCard
          title="Talent Score"
          value={`${stats?.talentScore ?? 0}/100`}
          icon={Zap}
          description="Top 5% on platform"
        />
      </div>

      {/* Analytics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="glass" className="overflow-hidden">
          <CardHeader className="border-b border-border-subtle bg-surface/30">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-heading-sm">
                <TrendingUp className="h-4 w-4 text-brand-purple-400" />
                Earnings Analytics
              </CardTitle>
              <Badge variant="secondary">Last 6 months</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {earningsData ? (
              <SpendingAnalyticsChart data={earningsData} />
            ) : (
              <div className="h-48 animate-pulse rounded-lg bg-muted/30" />
            )}
            <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4 text-body-sm">
              <span className="text-muted-foreground">Total earned</span>
              <span className="font-semibold">
                {formatCurrency(stats?.totalEarned ?? 0)}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass" className="overflow-hidden">
          <CardHeader className="border-b border-border-subtle bg-surface/30">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-heading-sm">
                <Briefcase className="h-4 w-4 text-brand-purple-400" />
                Billable Hours
              </CardTitle>
              <Badge variant="secondary">Monthly hours logged</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {hoursData ? (
              <AnalyticsBarChart
                data={hoursData}
                formatValue={(v) => `${v}h`}
                barClassName="bg-[var(--chart-2)]"
              />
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

      {/* Bottom row */}
      <div className="grid gap-6 lg:grid-cols-3">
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

        <div className="space-y-6">
          {/* Profile strength breakdown */}
          <Card variant="glass">
            <CardHeader className="border-b border-border-subtle pb-3">
              <CardTitle className="text-heading-sm">Profile Strength</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-4">
              <div>
                <div className="mb-2 flex items-center justify-between text-body-sm">
                  <span className="text-muted-foreground">Overall</span>
                  <span className="font-semibold text-brand-purple-400">
                    {stats?.profileStrength ?? 0}%
                  </span>
                </div>
                <Progress value={stats?.profileStrength ?? 0} className="h-2" />
              </div>
              <div className="space-y-2">
                {profileStrength?.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between text-body-xs"
                  >
                    <span
                      className={
                        item.completed
                          ? "text-foreground"
                          : "text-muted-foreground"
                      }
                    >
                      {item.completed ? "✓" : "○"} {item.label}
                    </span>
                    <span className="text-muted-foreground">{item.weight}%</span>
                  </div>
                ))}
              </div>
              <Button variant="secondary" size="sm" className="w-full" asChild>
                <Link href="/profile">Complete Profile</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Active contracts */}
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
                      {contract.companyName}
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
