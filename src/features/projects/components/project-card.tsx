"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/projects/${project.id}`}>
        <Card className="group h-full transition-all hover:border-foreground/20 hover:shadow-md">
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="truncate font-semibold group-hover:underline">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {project.companyName}
                  {project.freelancerName && ` · ${project.freelancerName}`}
                </p>
              </div>
              <StatusBadge status={project.status} />
            </div>

            <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{project.progress}%</span>
              </div>
              <Progress value={project.progress} />
            </div>

            <div className="mt-4 flex items-center justify-between border-t pt-4 text-sm">
              <div>
                <p className="text-muted-foreground">Budget</p>
                <p className="font-semibold">
                  {formatCurrency(project.spent)} / {formatCurrency(project.budget)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">Due</p>
                <p className="font-medium">{formatDate(project.endDate)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
