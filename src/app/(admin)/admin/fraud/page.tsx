"use client";

import { useState } from "react";
import { PageLoader } from "@/components/shared";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import {
  AdminFilters,
  AdminModuleShell,
} from "@/features/admin/components/admin-module-shell";
import { useFraudAlerts } from "@/hooks/use-admin-api";
import { useDebounce } from "@/hooks/use-mounted";
import { formatRelativeTime } from "@/lib/format";

const severityVariant: Record<string, string> = {
  critical: "bg-destructive/10 text-destructive border-destructive/30",
  high: "bg-amber-500/10 text-amber-600 border-amber-500/30",
  medium: "bg-blue-500/10 text-blue-600 border-blue-500/30",
  low: "bg-muted text-muted-foreground border-border-subtle",
};

export default function AdminFraudPage() {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading } = useFraudAlerts({
    query: debouncedSearch || undefined,
    severity: severity !== "all" ? (severity as "low" | "medium" | "high" | "critical") : undefined,
    status: status !== "all" ? status : undefined,
    limit: 50,
  });

  return (
    <AdminModuleShell
      title="Fraud Detection"
      description="Monitor suspicious activity, alerts, and investigation queue"
    >
      <AdminFilters
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search alerts…"
        filters={[
          {
            value: severity,
            onChange: setSeverity,
            options: [
              { value: "all", label: "All severity" },
              { value: "critical", label: "Critical" },
              { value: "high", label: "High" },
              { value: "medium", label: "Medium" },
              { value: "low", label: "Low" },
            ],
          },
          {
            value: status,
            onChange: setStatus,
            options: [
              { value: "all", label: "All statuses" },
              { value: "open", label: "Open" },
              { value: "investigating", label: "Investigating" },
              { value: "resolved", label: "Resolved" },
              { value: "dismissed", label: "Dismissed" },
            ],
          },
        ]}
      />
      {isLoading ? (
        <PageLoader />
      ) : (
        <div className="space-y-3">
          {data?.data.map((alert) => (
            <div
              key={alert.id}
              className={`rounded-xl border p-4 ${severityVariant[alert.severity] ?? ""}`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-body-sm font-semibold">{alert.title}</h3>
                    <StatusBadge status={alert.severity} />
                    <StatusBadge status={alert.status} />
                  </div>
                  <p className="mt-1 text-body-sm opacity-90">{alert.description}</p>
                  <p className="mt-2 text-caption opacity-75">
                    {alert.entityName} · {alert.entityType} ·{" "}
                    {formatRelativeTime(alert.detectedAt)}
                    {alert.assignedTo && ` · Assigned to ${alert.assignedTo}`}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {alert.signals.map((signal) => (
                      <Badge key={signal} variant="outline" className="text-[10px]">
                        {signal.replace(/_/g, " ")}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminModuleShell>
  );
}
