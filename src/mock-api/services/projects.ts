import {
  filterByQuery,
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import { mockProjects } from "../data";
import type { PaginationParams, Project, ProjectFilters } from "@/types";
import type { ProjectCreateFormData } from "@/lib/project-create-schema";

export async function getProjects(
  filters: ProjectFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockProjects];

  results = filterByQuery(results, filters.query, [
    "title",
    "description",
    "companyName",
    "freelancerName",
  ]);

  if (filters.status) {
    results = results.filter((p) => p.status === filters.status);
  }

  if (filters.companyId) {
    results = results.filter((p) => p.companyId === filters.companyId);
  }

  if (filters.freelancerId) {
    results = results.filter((p) => p.freelancerId === filters.freelancerId);
  }

  if (filters.priority) {
    results = results.filter((p) => p.priority === filters.priority);
  }

  return paginate(results, filters.page, filters.limit);
}

export async function getProjectById(id: string): Promise<Project> {
  await simulateDelay();
  const project = mockProjects.find((p) => p.id === id);
  if (!project) throw new MockApiError("Project not found", 404);
  return project;
}

export async function getActiveProjects(limit = 5): Promise<Project[]> {
  await simulateDelay(200);
  return mockProjects
    .filter((p) => p.status === "in_progress" || p.status === "review")
    .slice(0, limit);
}

export async function createProject(
  data: ProjectCreateFormData,
  companyId = "company-1",
  companyName = "Stripe"
): Promise<Project> {
  await simulateDelay(400);

  const project: Project = {
    id: `project-${Date.now()}`,
    title: data.title,
    description: data.description,
    companyId,
    companyName,
    status: "planning",
    budget: data.budget,
    spent: 0,
    startDate: data.startDate,
    endDate: data.endDate,
    skills: data.skills,
    milestones: [
      {
        id: `ms-${Date.now()}`,
        title: "Project Kickoff",
        description: "Initial planning and scope alignment",
        dueDate: data.startDate,
        completed: false,
        amount: Math.round(data.budget * 0.15),
      },
      {
        id: `ms-${Date.now() + 1}`,
        title: "Core Delivery",
        description: "Primary deliverables and implementation",
        dueDate: data.endDate,
        completed: false,
        amount: Math.round(data.budget * 0.7),
      },
      {
        id: `ms-${Date.now() + 2}`,
        title: "Final Handoff",
        description: "Review, documentation, and project close",
        dueDate: data.endDate,
        completed: false,
        amount: Math.round(data.budget * 0.15),
      },
    ],
    progress: 0,
    priority: data.priority,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  mockProjects.unshift(project);
  return project;
}
