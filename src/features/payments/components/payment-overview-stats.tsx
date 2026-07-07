"use client";

import {
  ArrowDownToLine,
  Clock,
  FileText,
  Lock,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { StatCard } from "@/components/shared";
import { formatCurrency } from "@/lib/format";
import type { PaymentDashboardStats } from "@/types";

interface PaymentOverviewStatsProps {
  stats?: PaymentDashboardStats;
  isFreelancer: boolean;
}

export function PaymentOverviewStats({
  stats,
  isFreelancer,
}: PaymentOverviewStatsProps) {
  if (!stats) return null;

  if (isFreelancer) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Earned"
          value={formatCurrency(stats.totalPaid)}
          icon={TrendingUp}
        />
        <StatCard
          title="Available Balance"
          value={formatCurrency(stats.availableBalance)}
          icon={Wallet}
        />
        <StatCard
          title="In Escrow"
          value={formatCurrency(stats.escrowHeld)}
          icon={Lock}
        />
        <StatCard
          title="This Month"
          value={formatCurrency(stats.monthlySpend)}
          icon={ArrowDownToLine}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Paid"
        value={formatCurrency(stats.totalPaid)}
        icon={TrendingUp}
      />
      <StatCard
        title="Escrow Held"
        value={formatCurrency(stats.escrowHeld)}
        icon={Lock}
      />
      <StatCard
        title="Pending"
        value={formatCurrency(stats.totalPending)}
        icon={Clock}
      />
      <StatCard
        title="Overdue Invoices"
        value={stats.overdueInvoices}
        icon={FileText}
      />
    </div>
  );
}
