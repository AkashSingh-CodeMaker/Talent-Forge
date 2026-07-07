"use client";

import { CheckCircle2, Circle, Clock, FileCheck, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { formatCurrency, formatDate } from "@/lib/format";
import type { ContractMilestone, ContractMilestoneStatus } from "@/types";
import { cn } from "@/lib/utils";

const statusConfig: Record<
  ContractMilestoneStatus,
  { label: string; variant: "default" | "secondary" | "success" | "warning" | "info"; icon: typeof Circle }
> = {
  pending: { label: "Pending", variant: "secondary", icon: Circle },
  in_progress: { label: "In Progress", variant: "info", icon: Clock },
  submitted: { label: "Submitted", variant: "warning", icon: FileCheck },
  approved: { label: "Approved", variant: "default", icon: CheckCircle2 },
  paid: { label: "Paid", variant: "success", icon: Wallet },
};

interface ContractMilestonesProps {
  milestones: ContractMilestone[];
  progress: number;
}

export function ContractMilestones({
  milestones,
  progress,
}: ContractMilestonesProps) {
  if (milestones.length === 0) {
    return (
      <p className="py-8 text-center text-body-sm text-muted-foreground">
        No milestones defined for this contract.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center justify-between text-body-sm">
          <span className="text-muted-foreground">Overall progress</span>
          <span className="font-semibold">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="relative space-y-0">
        {milestones.map((milestone, index) => {
          const config = statusConfig[milestone.status];
          const Icon = config.icon;
          const isLast = index === milestones.length - 1;

          return (
            <div key={milestone.id} className="relative flex gap-4 pb-8">
              {!isLast && (
                <div className="absolute left-[15px] top-8 h-[calc(100%-8px)] w-0.5 bg-border-subtle" />
              )}
              <div
                className={cn(
                  "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2",
                  milestone.status === "paid"
                    ? "border-emerald-500 bg-emerald-500/10"
                    : milestone.status === "in_progress" ||
                        milestone.status === "submitted"
                      ? "border-brand-purple-500 bg-brand-subtle"
                      : "border-border-subtle bg-surface"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    milestone.status === "paid"
                      ? "text-emerald-500"
                      : "text-muted-foreground"
                  )}
                />
              </div>
              <div className="min-w-0 flex-1 rounded-xl border border-border-subtle p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-body-sm font-semibold">
                      {milestone.title}
                    </h4>
                    <p className="mt-1 text-body-xs text-muted-foreground">
                      Due {formatDate(milestone.dueDate)}
                      {milestone.completedAt &&
                        ` · Completed ${formatDate(milestone.completedAt)}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={config.variant}>{config.label}</Badge>
                    <span className="text-body-sm font-semibold">
                      {formatCurrency(milestone.amount)}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-body-sm text-muted-foreground">
                  {milestone.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
