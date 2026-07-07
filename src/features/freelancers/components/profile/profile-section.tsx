import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface ProfileSectionProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function ProfileSection({
  title,
  description,
  icon: Icon,
  children,
  className,
  id,
}: ProfileSectionProps) {
  return (
    <section id={id} className={cn("glass-card overflow-hidden", className)}>
      <div className="border-b border-border-subtle px-6 py-4">
        <div className="flex items-center gap-2">
          {Icon && (
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-subtle">
              <Icon className="h-4 w-4 text-brand-purple-400" />
            </div>
          )}
          <div>
            <h2 className="text-heading-sm">{title}</h2>
            {description && (
              <p className="text-body-xs text-muted-foreground">{description}</p>
            )}
          </div>
        </div>
      </div>
      <div className="p-6">{children}</div>
    </section>
  );
}

export function ProfileStat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string | number;
  highlight?: boolean;
}) {
  return (
    <div className="text-center">
      <p
        className={cn(
          "text-heading-md font-bold",
          highlight && "text-gradient-brand"
        )}
      >
        {value}
      </p>
      <p className="text-body-xs text-muted-foreground">{label}</p>
    </div>
  );
}
