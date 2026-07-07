"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatRelativeTime } from "@/lib/format";
import type { FreelancerApplication } from "@/types";

const statusVariant: Record<
  FreelancerApplication["status"],
  "default" | "secondary" | "success" | "warning" | "destructive" | "info"
> = {
  pending: "warning",
  reviewing: "info",
  shortlisted: "secondary",
  interview: "default",
  rejected: "destructive",
  hired: "success",
};

interface ApplicationRowProps {
  application: FreelancerApplication;
  index?: number;
}

export function ApplicationRow({ application, index = 0 }: ApplicationRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="glass-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        {application.companyLogo && (
          <img
            src={application.companyLogo}
            alt={application.companyName}
            className="h-11 w-11 shrink-0 rounded-xl border border-border-subtle object-cover"
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-heading-sm">{application.roleTitle}</h3>
            <Badge
              variant={statusVariant[application.status]}
              className="capitalize"
            >
              {application.status}
            </Badge>
          </div>
          <p className="truncate text-body-sm text-muted-foreground">
            {application.companyName}
            {application.projectTitle && ` · ${application.projectTitle}`}
          </p>
          <p className="mt-1 line-clamp-2 text-body-xs text-muted-foreground">
            {application.coverLetter}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
        <p className="text-heading-sm font-semibold">
          {formatCurrency(application.proposedRate)}
          <span className="text-body-xs font-normal text-muted-foreground">
            /hr proposed
          </span>
        </p>
        <p className="flex items-center gap-1 text-caption text-muted-foreground">
          <MapPin className="h-3 w-3" />
          Applied {formatRelativeTime(application.appliedAt)}
        </p>
      </div>
    </motion.div>
  );
}
