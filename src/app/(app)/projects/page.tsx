"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { FolderKanban, Plus } from "lucide-react";
import {
  PageHeader,
  SearchInput,
  QueryState,
  CardGridSkeleton,
} from "@/components/shared";
import { ProjectCard } from "@/features/projects/components/project-card";
import { useProjects } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import { useIsFreelancer } from "@/hooks/use-freelancer";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProjectsPage() {
  const isFreelancer = useIsFreelancer();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading, isError, refetch } = useProjects({
    query: debouncedSearch || undefined,
    status:
      status !== "all"
        ? (status as
            | "planning"
            | "in_progress"
            | "review"
            | "completed"
            | "on_hold")
        : undefined,
    limit: 20,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Track and manage your company's freelance projects"
      >
        {!isFreelancer && (
          <Button asChild size="sm">
            <Link href="/projects/new">
              <Plus className="mr-2 h-4 w-4" aria-hidden />
              Create Project
            </Link>
          </Button>
        )}
      </PageHeader>
      <div className="flex flex-col gap-4 sm:flex-row">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search projects..."
          className="flex-1"
          aria-label="Search projects"
        />
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full sm:w-[180px]" aria-label="Filter by status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="planning">Planning</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="review">In Review</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="on_hold">On Hold</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <QueryState
        isLoading={isLoading}
        isError={isError}
        isEmpty={!data?.data.length}
        onRetry={() => refetch()}
        loadingFallback={<CardGridSkeleton count={6} />}
        emptyState={{
          title: "No projects found",
          description: "Try adjusting your search or create a new project.",
          icon: FolderKanban,
          action: !isFreelancer ? (
            <Button asChild size="sm">
              <Link href="/projects/new">Create Project</Link>
            </Button>
          ) : undefined,
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data?.data.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </QueryState>
    </div>
  );
}
