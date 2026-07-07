"use client";

import { FileText, Clock, CheckCircle2, DollarSign } from "lucide-react";
import { StatCard } from "@/components/shared";
import { formatCurrency } from "@/lib/format";
import type { ContractStats } from "@/types";

interface ContractListStatsProps {
  stats?: ContractStats;
}

export function ContractListStats({ stats }: ContractListStatsProps) {
  if (!stats) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Contracts" value={stats.total} icon={FileText} />
      <StatCard title="Active" value={stats.active} icon={CheckCircle2} />
      <StatCard
        title="Total Value"
        value={formatCurrency(stats.totalValue)}
        icon={DollarSign}
      />
      <StatCard
        title="Awaiting Signature"
        value={stats.awaitingSignature}
        icon={Clock}
      />
    </div>
  );
}
