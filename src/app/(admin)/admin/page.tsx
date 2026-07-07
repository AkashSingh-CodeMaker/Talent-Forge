"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  DollarSign,
  FileText,
  ShieldAlert,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/shared";
import { SpendingAnalyticsChart } from "@/features/dashboard/components/analytics-charts";
import { useAdminOverview, useFraudAlerts, useVerificationRequests } from "@/hooks/use-admin-api";
import { formatCurrency, formatRelativeTime } from "@/lib/format";
import { StatusBadge } from "@/components/shared/status-badge";

export default function AdminOverviewPage() {
  const { data: stats } = useAdminOverview();
  const { data: fraud } = useFraudAlerts({ limit: 5 });
  const { data: verifications } = useVerificationRequests({
    status: "pending",
    limit: 5,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-heading-lg font-bold">Platform Overview</h1>
        <p className="text-body-sm text-muted-foreground">
          Enterprise admin console — monitor users, payments, and platform health
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers.toLocaleString() ?? "—"}
          icon={Users}
        />
        <StatCard
          title="Total GMV"
          value={formatCurrency(stats?.totalGMV ?? 0)}
          icon={DollarSign}
        />
        <StatCard
          title="Active Contracts"
          value={stats?.activeContracts ?? 0}
          icon={FileText}
        />
        <StatCard
          title="Platform Revenue"
          value={formatCurrency(stats?.platformRevenue ?? 0)}
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Companies"
          value={stats?.totalCompanies ?? 0}
          icon={Building2}
        />
        <StatCard
          title="Freelancers"
          value={stats?.totalFreelancers ?? 0}
          icon={Users}
        />
        <StatCard
          title="Open Fraud Alerts"
          value={stats?.openFraudAlerts ?? 0}
          icon={ShieldAlert}
        />
        <StatCard
          title="Pending Verifications"
          value={stats?.pendingVerifications ?? 0}
          icon={BadgeCheck}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="glass">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-heading-sm">GMV Trend</CardTitle>
            <span className="text-caption text-emerald-500">
              +{stats?.monthlyGrowth ?? 0}% MoM
            </span>
          </CardHeader>
          <CardContent>
            <SpendingAnalyticsChart
              data={[
                { label: "Jan", value: 420000 },
                { label: "Feb", value: 580000 },
                { label: "Mar", value: 720000 },
                { label: "Apr", value: 890000 },
                { label: "May", value: 1050000 },
                { label: "Jun", value: 1180000 },
              ]}
            />
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-heading-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Recent Fraud Alerts
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/fraud">
                View all
                <ArrowUpRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {fraud?.data.slice(0, 4).map((alert) => (
              <div
                key={alert.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-border-subtle p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-body-sm font-medium">{alert.title}</p>
                  <p className="text-caption text-muted-foreground">
                    {alert.entityName} · {formatRelativeTime(alert.detectedAt)}
                  </p>
                </div>
                <StatusBadge status={alert.severity} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card variant="glass">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-heading-sm">Verification Queue</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/verifications">
              Review queue
              <ArrowUpRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-body-sm">
              <thead>
                <tr className="border-b border-border-subtle text-left text-caption text-muted-foreground">
                  <th className="pb-3 font-medium">Submitter</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Priority</th>
                  <th className="pb-3 font-medium">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {verifications?.data.map((v) => (
                  <tr key={v.id} className="border-b border-border-subtle/50">
                    <td className="py-3">{v.submitterName}</td>
                    <td className="py-3 capitalize">{v.type.replace("_", " ")}</td>
                    <td className="py-3">
                      <StatusBadge status={v.priority} />
                    </td>
                    <td className="py-3 text-muted-foreground">
                      {formatRelativeTime(v.submittedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
