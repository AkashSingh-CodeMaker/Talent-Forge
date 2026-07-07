"use client";

import {
  FileText,
  Send,
  PenLine,
  Flag,
  CreditCard,
  Package,
  FileEdit,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { formatRelativeTime } from "@/lib/format";
import type { ContractTimelineEvent, ContractTimelineEventType } from "@/types";
import { cn } from "@/lib/utils";

const eventIcons: Record<ContractTimelineEventType, typeof FileText> = {
  created: FileText,
  sent: Send,
  signed: PenLine,
  milestone: Flag,
  payment: CreditCard,
  deliverable: Package,
  amendment: FileEdit,
  completed: CheckCircle2,
  note: MessageSquare,
};

const eventColors: Record<ContractTimelineEventType, string> = {
  created: "bg-muted text-muted-foreground",
  sent: "bg-blue-500/10 text-blue-500",
  signed: "bg-emerald-500/10 text-emerald-500",
  milestone: "bg-brand-subtle text-brand-purple-400",
  payment: "bg-amber-500/10 text-amber-500",
  deliverable: "bg-indigo-500/10 text-indigo-500",
  amendment: "bg-orange-500/10 text-orange-500",
  completed: "bg-emerald-500/10 text-emerald-500",
  note: "bg-muted text-muted-foreground",
};

interface ContractTimelineProps {
  events: ContractTimelineEvent[];
}

export function ContractTimeline({ events }: ContractTimelineProps) {
  const sorted = [...events].sort(
    (a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  if (sorted.length === 0) {
    return (
      <p className="py-8 text-center text-body-sm text-muted-foreground">
        No timeline events yet.
      </p>
    );
  }

  return (
    <div className="relative space-y-0">
      {sorted.map((event, index) => {
        const Icon = eventIcons[event.type];
        const isLast = index === sorted.length - 1;

        return (
          <div key={event.id} className="relative flex gap-4 pb-6">
            {!isLast && (
              <div className="absolute left-[15px] top-8 h-[calc(100%-8px)] w-0.5 bg-border-subtle" />
            )}
            <div
              className={cn(
                "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                eventColors[event.type]
              )}
            >
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-body-sm font-medium">{event.title}</p>
                <span className="text-caption text-muted-foreground">
                  {formatRelativeTime(event.timestamp)}
                </span>
              </div>
              <p className="mt-0.5 text-body-xs text-muted-foreground">
                {event.description}
              </p>
              {event.actor && (
                <p className="mt-1 text-caption text-muted-foreground">
                  by {event.actor}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
