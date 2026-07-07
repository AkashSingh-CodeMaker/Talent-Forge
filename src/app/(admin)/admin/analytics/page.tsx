"use client";

import { PageLoader } from "@/components/shared";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AnalyticsBarChart,
  SpendingAnalyticsChart,
} from "@/features/dashboard/components/analytics-charts";
import { TransactionBreakdownChart } from "@/features/payments/components/transaction-breakdown-chart";
import { AdminModuleShell } from "@/features/admin/components/admin-module-shell";
import { useAdminAnalytics } from "@/hooks/use-admin-api";
import { formatCurrency } from "@/lib/format";

export default function AdminAnalyticsPage() {
  const { data: analytics, isLoading } = useAdminAnalytics();

  if (isLoading) return <PageLoader />;

  return (
    <AdminModuleShell
      title="Analytics"
      description="Platform-wide metrics — GMV, user growth, and revenue breakdown"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-heading-sm">Gross Merchandise Value</CardTitle>
          </CardHeader>
          <CardContent>
            {analytics && <SpendingAnalyticsChart data={analytics.gmvChart} />}
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-heading-sm">User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            {analytics && (
              <AnalyticsBarChart
                data={analytics.userGrowthChart}
                barClassName="bg-[var(--chart-2)]"
              />
            )}
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-heading-sm">Contract Volume</CardTitle>
          </CardHeader>
          <CardContent>
            {analytics && (
              <AnalyticsBarChart
                data={analytics.contractVolumeChart}
                barClassName="bg-[var(--chart-3)]"
              />
            )}
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardHeader>
            <CardTitle className="text-heading-sm">Revenue by Category</CardTitle>
          </CardHeader>
          <CardContent>
            {analytics && (
              <TransactionBreakdownChart data={analytics.revenueByCategory} />
            )}
          </CardContent>
        </Card>
      </div>

      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-heading-sm">Top Companies by Spend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analytics?.topCompanies.map((co, i) => (
              <div key={co.name} className="flex items-center gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-caption font-medium">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-body-sm font-medium">{co.name}</p>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-brand-gradient"
                      style={{
                        width: `${(co.spend / (analytics.topCompanies[0]?.spend ?? 1)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <span className="shrink-0 text-body-sm font-semibold">
                  {formatCurrency(co.spend)}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AdminModuleShell>
  );
}
