"use client";

import { Download, FileBarChart } from "lucide-react";
import { PageLoader } from "@/components/shared";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdminModuleShell } from "@/features/admin/components/admin-module-shell";
import { useAdminReports } from "@/hooks/use-admin-api";
import { formatDate, formatRelativeTime } from "@/lib/format";

const typeIcons: Record<string, typeof FileBarChart> = {
  financial: FileBarChart,
  compliance: FileBarChart,
  usage: FileBarChart,
  fraud: FileBarChart,
  audit: FileBarChart,
};

export default function AdminReportsPage() {
  const { data: reports, isLoading } = useAdminReports();

  return (
    <AdminModuleShell
      title="Reports"
      description="Generate and download platform reports for compliance and finance"
      actions={
        <Button size="sm">Generate Report</Button>
      }
    >
      {isLoading ? (
        <PageLoader />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reports?.map((report) => {
            const Icon = typeIcons[report.type] ?? FileBarChart;
            return (
              <Card key={report.id} variant="glass" className="hover-lift">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-subtle">
                      <Icon className="h-5 w-5 text-brand-purple-400" />
                    </div>
                    <StatusBadge status={report.status} />
                  </div>
                  <h3 className="mt-4 text-body-sm font-semibold">{report.title}</h3>
                  <p className="mt-1 text-caption text-muted-foreground capitalize">
                    {report.type} · {report.period}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
                    <div className="text-caption text-muted-foreground">
                      {report.generatedAt
                        ? formatRelativeTime(report.generatedAt)
                        : report.scheduledFor
                          ? `Scheduled ${formatDate(report.scheduledFor)}`
                          : "Generating…"}
                      {report.fileSize && ` · ${report.fileSize}`}
                    </div>
                    {report.status === "ready" && (
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </AdminModuleShell>
  );
}
