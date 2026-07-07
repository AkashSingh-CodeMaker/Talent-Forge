"use client";

import { motion } from "framer-motion";
import { MapPin, Star, Verified } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { UserAvatar } from "@/components/shared/user-avatar";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCurrency } from "@/lib/format";
import type { Freelancer } from "@/types";

interface FreelancerCardProps {
  freelancer: Freelancer;
  index?: number;
}

export function FreelancerCard({ freelancer, index = 0 }: FreelancerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/freelancers/${freelancer.id}`}>
        <Card variant="glass" className="group h-full hover-lift">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <UserAvatar
                name={`${freelancer.firstName} ${freelancer.lastName}`}
                src={freelancer.avatar}
                size="lg"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-semibold group-hover:underline">
                    {freelancer.firstName} {freelancer.lastName}
                  </h3>
                  {freelancer.verified && (
                    <Verified className="h-4 w-4 shrink-0 text-blue-500" />
                  )}
                </div>
                <p className="truncate text-sm text-muted-foreground">
                  {freelancer.title}
                </p>
              </div>
            </div>

            <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
              {freelancer.bio}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {freelancer.skills.slice(0, 4).map((skill) => (
                <Badge key={skill.name} variant="secondary" className="text-xs">
                  {skill.name}
                </Badge>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t pt-4">
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {freelancer.rating}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {freelancer.location}
                </span>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  {formatCurrency(freelancer.hourlyRate)}/hr
                </p>
                <StatusBadge status={freelancer.availability} />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
