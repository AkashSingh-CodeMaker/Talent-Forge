import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Heading, Text } from "@/components/design-system";

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  children,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="space-y-1">
        <Heading size="lg">{title}</Heading>
        {description && (
          <Text size="sm" tone="muted">
            {description}
          </Text>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: LucideIcon;
  trend?: { value: number; label: string };
  className?: string;
}

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "glass-card hover-lift rounded-xl p-6",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <Text size="sm" tone="muted" weight="medium">
          {title}
        </Text>
        {Icon && (
          <div className="rounded-lg bg-brand-subtle p-2">
            <Icon className="h-4 w-4 text-brand-purple-400" />
          </div>
        )}
      </div>
      <div className="mt-3">
        <p className="text-heading-lg font-bold tracking-tight">{value}</p>
        {(description || trend) && (
          <div className="mt-1 flex items-center gap-2">
            {trend && (
              <span
                className={cn(
                  "text-body-xs font-medium",
                  trend.value >= 0 ? "text-success" : "text-destructive"
                )}
              >
                {trend.value >= 0 ? "+" : ""}
                {trend.value}%
              </span>
            )}
            {description && (
              <Text size="xs" tone="muted">
                {description}
              </Text>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
