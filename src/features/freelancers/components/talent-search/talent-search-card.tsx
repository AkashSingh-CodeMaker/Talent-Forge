"use client";

import { motion } from "framer-motion";
import { MapPin, Star, Verified, Zap } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/shared/status-badge";
import { OptimizedImage } from "@/components/shared";
import { formatCurrency } from "@/lib/format";
import type { Freelancer } from "@/types";

interface TalentSearchCardProps {
  freelancer: Freelancer;
  index?: number;
}

const verificationLabels: Record<string, string> = {
  basic: "Basic",
  verified: "Verified",
  premium: "Premium",
  enterprise: "Enterprise",
};

export function TalentSearchCard({
  freelancer,
  index = 0,
}: TalentSearchCardProps) {
  const fullName = `${freelancer.firstName} ${freelancer.lastName}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
    >
      <Link href={`/freelancers/${freelancer.id}`}>
        <article className="glass-card group flex h-full flex-col overflow-hidden hover-lift">
          <div className="flex gap-4 p-5">
            <div className="relative shrink-0">
              {freelancer.avatar && (
                <OptimizedImage
                  src={freelancer.avatar}
                  alt={fullName}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-xl border border-border-subtle object-cover"
                />
              )}
              {freelancer.verified && (
                <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gradient">
                  <Verified className="h-3 w-3 text-white" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="truncate text-heading-sm group-hover:text-brand-purple-400 transition-colors">
                    {fullName}
                  </h3>
                  <p className="truncate text-body-sm text-muted-foreground">
                    {freelancer.title}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="flex items-center gap-1 text-body-sm">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-medium">{freelancer.rating}</span>
                    <span className="text-muted-foreground">
                      ({freelancer.reviewCount})
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-body-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {freelancer.location}
                </span>
                <span>{freelancer.yearsOfExperience} yrs exp</span>
                <Badge variant="outline" className="text-caption capitalize">
                  {verificationLabels[freelancer.verificationLevel]}
                </Badge>
              </div>
            </div>
          </div>

          {/* Talent Score */}
          <div className="border-t border-border-subtle px-5 py-3">
            <div className="flex items-center justify-between text-body-xs">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Zap className="h-3.5 w-3.5 text-brand-purple-400" />
                Talent Score
              </span>
              <span className="font-semibold text-brand-purple-400">
                {freelancer.talentScore}/100
              </span>
            </div>
            <Progress
              value={freelancer.talentScore}
              className="mt-1.5 h-1.5"
            />
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 px-5 pb-3">
            {freelancer.skills.slice(0, 5).map((skill) => (
              <Badge key={skill.name} variant="secondary" className="text-caption">
                {skill.name}
              </Badge>
            ))}
            {freelancer.skills.length > 5 && (
              <Badge variant="outline" className="text-caption">
                +{freelancer.skills.length - 5}
              </Badge>
            )}
          </div>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between border-t border-border-subtle bg-surface/30 px-5 py-3">
            <div>
              <p className="text-heading-sm font-bold">
                {formatCurrency(freelancer.hourlyRate)}
                <span className="text-body-xs font-normal text-muted-foreground">
                  /hr
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={freelancer.availability} />
              <Button
                size="sm"
                variant="secondary"
                className="opacity-0 transition-opacity group-hover:opacity-100"
                onClick={(e) => e.preventDefault()}
              >
                View Profile
              </Button>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
