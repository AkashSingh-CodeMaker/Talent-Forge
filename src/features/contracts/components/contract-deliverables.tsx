"use client";

import { File, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import type { ContractDeliverable, DeliverableStatus } from "@/types";

const statusVariant: Record<
  DeliverableStatus,
  "default" | "secondary" | "success" | "warning" | "destructive" | "info"
> = {
  not_started: "secondary",
  in_progress: "info",
  submitted: "warning",
  approved: "success",
  rejected: "destructive",
};

const statusLabel: Record<DeliverableStatus, string> = {
  not_started: "Not Started",
  in_progress: "In Progress",
  submitted: "Submitted",
  approved: "Approved",
  rejected: "Rejected",
};

interface ContractDeliverablesProps {
  deliverables: ContractDeliverable[];
}

export function ContractDeliverables({ deliverables }: ContractDeliverablesProps) {
  if (deliverables.length === 0) {
    return (
      <p className="py-8 text-center text-body-sm text-muted-foreground">
        No deliverables defined for this contract.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {deliverables.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-border-subtle p-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4 className="text-body-sm font-semibold">{item.title}</h4>
              <p className="mt-1 text-body-xs text-muted-foreground">
                Due {formatDate(item.dueDate)}
                {item.submittedAt &&
                  ` · Submitted ${formatDate(item.submittedAt)}`}
                {item.approvedAt && ` · Approved ${formatDate(item.approvedAt)}`}
              </p>
            </div>
            <Badge variant={statusVariant[item.status]}>
              {statusLabel[item.status]}
            </Badge>
          </div>
          <p className="mt-2 text-body-sm text-muted-foreground">
            {item.description}
          </p>
          {item.attachments && item.attachments.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {item.attachments.map((file) => (
                <Button
                  key={file.name}
                  variant="outline"
                  size="sm"
                  className="h-8 gap-2 text-caption"
                  asChild
                >
                  <a href={file.url}>
                    <File className="h-3.5 w-3.5" />
                    {file.name}
                    {file.size && (
                      <span className="text-muted-foreground">({file.size})</span>
                    )}
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </a>
                </Button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
