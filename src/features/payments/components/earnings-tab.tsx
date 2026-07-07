"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SpendingAnalyticsChart } from "@/features/dashboard/components/analytics-charts";
import {
  usePaymentBreakdown,
  usePaymentDashboardStats,
  usePaymentEarningsChart,
} from "@/hooks/use-api";
import { formatCurrency } from "@/lib/format";
import { TransactionBreakdownChart } from "./transaction-breakdown-chart";

interface EarningsTabProps {
  isFreelancer: boolean;
}

export function EarningsTab({ isFreelancer }: EarningsTabProps) {
  const { data: chartData } = usePaymentEarningsChart();
  const { data: breakdown } = usePaymentBreakdown();
  const { data: stats } = usePaymentDashboardStats();

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card variant="glass" className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-heading-sm">
            {isFreelancer ? "Earnings Over Time" : "Spend Over Time"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {chartData && chartData.length > 0 ? (
            <SpendingAnalyticsChart data={chartData} />
          ) : (
            <p className="py-8 text-center text-body-sm text-muted-foreground">
              No earnings data yet
            </p>
          )}
        </CardContent>
      </Card>

      <Card variant="glass">
        <CardHeader>
          <CardTitle className="text-heading-sm">Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          {breakdown && breakdown.length > 0 ? (
            <TransactionBreakdownChart data={breakdown} />
          ) : (
            <p className="text-body-sm text-muted-foreground">No data</p>
          )}
        </CardContent>
      </Card>

      <Card variant="glass" className="lg:col-span-3">
        <CardHeader>
          <CardTitle className="text-heading-sm">Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-border-subtle p-4">
              <p className="text-caption text-muted-foreground">
                {isFreelancer ? "Total Earned" : "Total Paid"}
              </p>
              <p className="mt-1 text-heading-sm font-bold">
                {formatCurrency(stats?.totalPaid ?? 0)}
              </p>
            </div>
            <div className="rounded-lg border border-border-subtle p-4">
              <p className="text-caption text-muted-foreground">Processing</p>
              <p className="mt-1 text-heading-sm font-bold">
                {formatCurrency(stats?.totalProcessing ?? 0)}
              </p>
            </div>
            <div className="rounded-lg border border-border-subtle p-4">
              <p className="text-caption text-muted-foreground">Pending</p>
              <p className="mt-1 text-heading-sm font-bold">
                {formatCurrency(stats?.totalPending ?? 0)}
              </p>
            </div>
            <div className="rounded-lg border border-border-subtle p-4">
              <p className="text-caption text-muted-foreground">
                {isFreelancer ? "Withdrawn" : "In Escrow"}
              </p>
              <p className="mt-1 text-heading-sm font-bold">
                {formatCurrency(
                  isFreelancer
                    ? stats?.totalWithdrawn ?? 0
                    : stats?.escrowHeld ?? 0
                )}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
