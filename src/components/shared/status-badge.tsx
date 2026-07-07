import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusConfig: Record<
  string,
  { label: string; variant: "default" | "secondary" | "success" | "warning" | "destructive" | "info" | "outline" }
> = {
  draft: { label: "Draft", variant: "secondary" },
  pending: { label: "Pending", variant: "warning" },
  active: { label: "Active", variant: "success" },
  completed: { label: "Completed", variant: "info" },
  cancelled: { label: "Cancelled", variant: "destructive" },
  planning: { label: "Planning", variant: "secondary" },
  in_progress: { label: "In Progress", variant: "info" },
  review: { label: "In Review", variant: "warning" },
  on_hold: { label: "On Hold", variant: "outline" },
  processing: { label: "Processing", variant: "warning" },
  failed: { label: "Failed", variant: "destructive" },
  refunded: { label: "Refunded", variant: "secondary" },
  held: { label: "Held", variant: "warning" },
  released: { label: "Released", variant: "success" },
  disputed: { label: "Disputed", variant: "destructive" },
  sent: { label: "Sent", variant: "info" },
  paid: { label: "Paid", variant: "success" },
  overdue: { label: "Overdue", variant: "destructive" },
  available: { label: "Available", variant: "success" },
  limited: { label: "Limited", variant: "warning" },
  unavailable: { label: "Unavailable", variant: "secondary" },
  unread: { label: "Unread", variant: "info" },
  read: { label: "Read", variant: "secondary" },
  archived: { label: "Archived", variant: "outline" },
  fixed: { label: "Fixed Price", variant: "default" },
  hourly: { label: "Hourly", variant: "info" },
  retainer: { label: "Retainer", variant: "secondary" },
  banned: { label: "Banned", variant: "destructive" },
  low: { label: "Low", variant: "secondary" },
  medium: { label: "Medium", variant: "info" },
  high: { label: "High", variant: "warning" },
  critical: { label: "Critical", variant: "destructive" },
  investigating: { label: "Investigating", variant: "warning" },
  open: { label: "Open", variant: "destructive" },
  resolved: { label: "Resolved", variant: "success" },
  dismissed: { label: "Dismissed", variant: "secondary" },
  in_review: { label: "In Review", variant: "info" },
  approved: { label: "Approved", variant: "success" },
  rejected: { label: "Rejected", variant: "destructive" },
  normal: { label: "Normal", variant: "secondary" },
  generating: { label: "Generating", variant: "info" },
  scheduled: { label: "Scheduled", variant: "secondary" },
  ready: { label: "Ready", variant: "success" },
};

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] ?? {
    label: status.replace(/_/g, " "),
    variant: "outline" as const,
  };

  return (
    <Badge variant={config.variant} className={cn("capitalize", className)}>
      {config.label}
    </Badge>
  );
}
