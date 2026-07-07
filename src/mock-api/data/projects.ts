import type { Project } from "@/types";
import { mockProjects as generatedProjects } from "./generated/projects.data";
import { demoProjectsById } from "./demo-seed";

export const mockProjects: Project[] = generatedProjects.map(
  (project) => demoProjectsById[project.id] ?? project
);
