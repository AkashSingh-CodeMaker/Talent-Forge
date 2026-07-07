import { z } from "zod";
import { FREELANCER_LEVELS } from "./constants";

export const projectPrioritySchema = z.enum([
  "low",
  "medium",
  "high",
  "urgent",
]);

export const projectBudgetTypeSchema = z.enum([
  "fixed",
  "hourly",
  "flexible",
]);

export const projectContractTypeSchema = z.enum([
  "fixed",
  "hourly",
  "retainer",
]);

export const projectLocationPreferenceSchema = z.enum([
  "remote",
  "hybrid",
  "onsite",
  "any",
]);

export const projectExperienceLevelSchema = z.enum(FREELANCER_LEVELS);

/** Step 1 — Basic Information */
export const projectBasicInfoSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(120, "Title must be under 120 characters"),
  description: z
    .string()
    .min(30, "Description must be at least 30 characters")
    .max(3000, "Description must be under 3000 characters"),
  priority: projectPrioritySchema,
  department: z.string().min(1, "Department is required"),
});

/** Step 2 — Skills Required */
export const projectSkillsSchema = z.object({
  skills: z
    .array(z.string())
    .min(1, "Select at least one skill")
    .max(12, "Maximum 12 skills"),
});

/** Step 3 — Budget */
export const projectBudgetSchema = z
  .object({
    budget: z.coerce
      .number()
      .min(1000, "Minimum budget is $1,000")
      .max(5000000, "Maximum budget is $5,000,000"),
    budgetType: projectBudgetTypeSchema,
    hourlyRateMax: z.coerce.number().optional(),
  })
  .refine(
    (data) =>
      data.budgetType !== "hourly" ||
      (data.hourlyRateMax !== undefined && data.hourlyRateMax >= 25),
    {
      message: "Hourly rate max must be at least $25/hr",
      path: ["hourlyRateMax"],
    }
  );

/** Step 4 — Timeline */
export const projectTimelineSchema = z
  .object({
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    flexibleTimeline: z.boolean(),
  })
  .refine(
    (data) => {
      if (!data.startDate || !data.endDate) return true;
      return new Date(data.endDate) > new Date(data.startDate);
    },
    {
      message: "End date must be after start date",
      path: ["endDate"],
    }
  );

/** Step 5 — Contract Type */
export const projectContractTypeStepSchema = z
  .object({
    contractType: projectContractTypeSchema,
    retainerHours: z.coerce.number().optional(),
  })
  .refine(
    (data) =>
      data.contractType !== "retainer" ||
      (data.retainerHours !== undefined && data.retainerHours >= 10),
    {
      message: "Retainer requires at least 10 hours per month",
      path: ["retainerHours"],
    }
  );

/** Step 6 — Team Requirements */
export const projectTeamRequirementsSchema = z.object({
  teamSize: z.coerce
    .number()
    .min(1, "At least 1 freelancer required")
    .max(20, "Maximum 20 freelancers"),
  experienceLevel: projectExperienceLevelSchema,
  locationPreference: projectLocationPreferenceSchema,
  timezoneOverlap: z.string().optional(),
  additionalRequirements: z.string().max(1000).optional(),
});

/** Full project creation schema */
export const projectCreateSchema = projectBasicInfoSchema
  .merge(projectSkillsSchema)
  .merge(projectBudgetSchema)
  .merge(projectTimelineSchema)
  .merge(projectContractTypeStepSchema)
  .merge(projectTeamRequirementsSchema);

export type ProjectCreateFormData = z.infer<typeof projectCreateSchema>;

export const PROJECT_CREATE_STEPS = [
  {
    id: 1,
    key: "basic",
    title: "Basic Information",
    description: "Project title and overview",
    fields: [
      "title",
      "description",
      "priority",
      "department",
    ] as const,
    schema: projectBasicInfoSchema,
  },
  {
    id: 2,
    key: "skills",
    title: "Skills Required",
    description: "Technical skills needed",
    fields: ["skills"] as const,
    schema: projectSkillsSchema,
  },
  {
    id: 3,
    key: "budget",
    title: "Budget",
    description: "Budget and compensation",
    fields: ["budget", "budgetType", "hourlyRateMax"] as const,
    schema: projectBudgetSchema,
  },
  {
    id: 4,
    key: "timeline",
    title: "Timeline",
    description: "Schedule and deadlines",
    fields: ["startDate", "endDate", "flexibleTimeline"] as const,
    schema: projectTimelineSchema,
  },
  {
    id: 5,
    key: "contract",
    title: "Contract Type",
    description: "Engagement structure",
    fields: ["contractType", "retainerHours"] as const,
    schema: projectContractTypeStepSchema,
  },
  {
    id: 6,
    key: "team",
    title: "Team Requirements",
    description: "Who you need to hire",
    fields: [
      "teamSize",
      "experienceLevel",
      "locationPreference",
      "timezoneOverlap",
      "additionalRequirements",
    ] as const,
    schema: projectTeamRequirementsSchema,
  },
  {
    id: 7,
    key: "review",
    title: "Review & Publish",
    description: "Confirm and publish",
    fields: [] as const,
    schema: z.object({}),
  },
] as const;

export const PROJECT_CREATE_DEFAULT_VALUES: ProjectCreateFormData = {
  title: "",
  description: "",
  priority: "medium",
  department: "",
  skills: [],
  budget: 50000,
  budgetType: "fixed",
  hourlyRateMax: undefined,
  startDate: "",
  endDate: "",
  flexibleTimeline: false,
  contractType: "fixed",
  retainerHours: undefined,
  teamSize: 1,
  experienceLevel: "expert",
  locationPreference: "remote",
  timezoneOverlap: "",
  additionalRequirements: "",
};

export type ProjectCreateStepField =
  (typeof PROJECT_CREATE_STEPS)[number]["fields"][number];
