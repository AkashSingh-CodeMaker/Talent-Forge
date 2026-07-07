"use client";

import { cn } from "@/lib/utils";
import type { PresenceStatus } from "@/types";

const statusColors: Record<PresenceStatus, string> = {
  online: "bg-emerald-500",
  away: "bg-amber-500",
  offline: "bg-muted-foreground/40",
};

const statusLabels: Record<PresenceStatus, string> = {
  online: "Online",
  away: "Away",
  offline: "Offline",
};

interface OnlineStatusBadgeProps {
  status: PresenceStatus;
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
}

export function OnlineStatusBadge({
  status,
  size = "sm",
  showLabel = false,
  className,
}: OnlineStatusBadgeProps) {
  const dotSize = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span
        className={cn(
          "rounded-full ring-2 ring-surface",
          dotSize,
          statusColors[status],
          status === "online" && "animate-pulse"
        )}
        title={statusLabels[status]}
      />
      {showLabel && (
        <span className="text-caption text-muted-foreground">
          {statusLabels[status]}
        </span>
      )}
    </span>
  );
}

interface AvatarWithStatusProps {
  children: React.ReactNode;
  status: PresenceStatus;
}

export function AvatarWithStatus({ children, status }: AvatarWithStatusProps) {
  return (
    <div className="relative inline-flex shrink-0">
      {children}
      <span
        className={cn(
          "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-surface",
          statusColors[status],
          status === "online" && "animate-pulse"
        )}
      />
    </div>
  );
}
