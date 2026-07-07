"use client";

import { use } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageLoader, StatusBadge } from "@/components/shared";
import { useProject } from "@/hooks/use-api";
import { formatCurrency, formatDate } from "@/lib/format";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: project, isLoading } = useProject(id);

  if (isLoading) return <PageLoader />;
  if (!project) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/projects">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to projects
        </Link>
      </Button>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{project.title}</h1>
          <p className="text-muted-foreground">
            {project.companyName}
            {project.freelancerName && ` · ${project.freelancerName}`}
          </p>
        </div>
        <div className="flex gap-2">
          <StatusBadge status={project.status} />
          <StatusBadge status={project.priority} />
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle>Overview</CardTitle></CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{project.description}</p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span className="font-medium">{project.progress}%</span>
            </div>
            <Progress value={project.progress} />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3 text-sm">
            <div>
              <p className="text-muted-foreground">Budget</p>
              <p className="font-semibold">{formatCurrency(project.budget)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Spent</p>
              <p className="font-semibold">{formatCurrency(project.spent)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Timeline</p>
              <p className="font-semibold">
                {formatDate(project.startDate)} — {formatDate(project.endDate)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Milestones</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {project.milestones.map((milestone) => (
            <div key={milestone.id} className="flex items-start gap-3 rounded-lg border p-4">
              <CheckCircle2
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  milestone.completed ? "text-emerald-500" : "text-muted-foreground"
                }`}
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{milestone.title}</h4>
                  <span className="text-sm font-semibold">
                    {formatCurrency(milestone.amount)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{milestone.description}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Due {formatDate(milestone.dueDate)}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
