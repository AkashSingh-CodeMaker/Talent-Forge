"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatRelativeTime } from "@/lib/format";
import type { Applicant } from "@/types";

const statusVariant: Record<
  Applicant["status"],
  "default" | "secondary" | "success" | "warning" | "destructive" | "info"
> = {
  pending: "warning",
  reviewing: "info",
  shortlisted: "secondary",
  interview: "default",
  rejected: "destructive",
  hired: "success",
};

interface ApplicantRowProps {
  applicant: Applicant;
  index?: number;
}

export function ApplicantRow({ applicant, index = 0 }: ApplicantRowProps) {
  const fullName = `${applicant.firstName} ${applicant.lastName}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="glass-card group flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <img
          src={applicant.avatar}
          alt={fullName}
          className="h-12 w-12 shrink-0 rounded-xl border border-border-subtle object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-heading-sm">{fullName}</h3>
            <Badge variant={statusVariant[applicant.status]} className="capitalize">
              {applicant.status}
            </Badge>
          </div>
          <p className="truncate text-body-sm text-muted-foreground">
            {applicant.title} · Applied for {applicant.roleTitle}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-body-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {applicant.location}
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              {applicant.rating}
            </span>
            <span>Score {applicant.talentScore}</span>
            <span>{applicant.yearsOfExperience} yrs exp</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
        <div className="text-right">
          <p className="text-heading-sm font-semibold">
            {formatCurrency(applicant.hourlyRate)}
            <span className="text-body-xs font-normal text-muted-foreground">
              /hr
            </span>
          </p>
          <p className="text-caption text-muted-foreground">
            Applied {formatRelativeTime(applicant.appliedAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          {applicant.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="outline" className="text-caption">
              {skill}
            </Badge>
          ))}
        </div>
        <Button size="sm" variant="secondary" asChild>
          <Link href={`/freelancers/${applicant.freelancerId}`}>
            View Profile
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}
