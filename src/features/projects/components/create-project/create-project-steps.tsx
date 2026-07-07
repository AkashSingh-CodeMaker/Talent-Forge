"use client";

import type { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PROJECT_DEPARTMENTS } from "@/lib/constants";
import type { ProjectCreateFormData } from "@/lib/project-create-schema";

interface StepProps {
  form: UseFormReturn<ProjectCreateFormData>;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-body-xs text-destructive">{message}</p>;
}

export function BasicInfoStep({ form }: StepProps) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = form;
  const priority = watch("priority");
  const department = watch("department");

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="title">Project Title</Label>
        <Input
          id="title"
          placeholder="e.g. Payment Dashboard Redesign"
          {...register("title")}
        />
        <FieldError message={errors.title?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          rows={5}
          placeholder="Describe the project scope, goals, and expected outcomes..."
          {...register("description")}
        />
        <FieldError message={errors.description?.message} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Priority</Label>
          <Select
            value={priority}
            onValueChange={(v) =>
              setValue("priority", v as ProjectCreateFormData["priority"], {
                shouldValidate: true,
              })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
            </SelectContent>
          </Select>
          <FieldError message={errors.priority?.message} />
        </div>

        <div className="space-y-2">
          <Label>Department</Label>
          <Select
            value={department}
            onValueChange={(v) =>
              setValue("department", v, { shouldValidate: true })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {PROJECT_DEPARTMENTS.map((dept) => (
                <SelectItem key={dept} value={dept}>
                  {dept}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError message={errors.department?.message} />
        </div>
      </div>
    </div>
  );
}

export function SkillsStep({
  form,
  skillOptions,
}: StepProps & { skillOptions: string[] }) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = form;
  const skills = watch("skills") ?? [];

  const toggleSkill = (skill: string) => {
    const next = skills.includes(skill)
      ? skills.filter((s) => s !== skill)
      : [...skills, skill];
    setValue("skills", next, { shouldValidate: true });
  };

  return (
    <div className="space-y-4">
      <p className="text-body-sm text-muted-foreground">
        Select the skills freelancers need for this project. Choose at least one.
      </p>
      <div className="flex flex-wrap gap-2">
        {skillOptions.map((skill) => (
          <button
            key={skill}
            type="button"
            onClick={() => toggleSkill(skill)}
            className={`rounded-full border px-3 py-1.5 text-body-sm transition-fast ${
              skills.includes(skill)
                ? "border-brand-purple-500/50 bg-brand-subtle text-foreground"
                : "border-border-subtle text-muted-foreground hover:border-border-strong"
            }`}
          >
            {skill}
          </button>
        ))}
      </div>
      {skills.length > 0 && (
        <p className="text-body-xs text-muted-foreground">
          {skills.length} skill{skills.length !== 1 ? "s" : ""} selected
        </p>
      )}
      <FieldError message={errors.skills?.message} />
    </div>
  );
}

export function BudgetStep({ form }: StepProps) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = form;
  const budgetType = watch("budgetType");

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label>Budget Type</Label>
        <Select
          value={budgetType}
          onValueChange={(v) =>
            setValue("budgetType", v as ProjectCreateFormData["budgetType"], {
              shouldValidate: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="fixed">Fixed Price</SelectItem>
            <SelectItem value="hourly">Hourly Rate Cap</SelectItem>
            <SelectItem value="flexible">Flexible / TBD</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="budget">
          {budgetType === "hourly" ? "Maximum Budget" : "Total Budget"} (USD)
        </Label>
        <Input
          id="budget"
          type="number"
          min={1000}
          step={500}
          {...register("budget")}
        />
        <FieldError message={errors.budget?.message} />
      </div>

      {budgetType === "hourly" && (
        <div className="space-y-2">
          <Label htmlFor="hourlyRateMax">Maximum Hourly Rate (USD)</Label>
          <Input
            id="hourlyRateMax"
            type="number"
            min={25}
            placeholder="e.g. 185"
            {...register("hourlyRateMax")}
          />
          <FieldError message={errors.hourlyRateMax?.message} />
        </div>
      )}
    </div>
  );
}

export function TimelineStep({ form }: StepProps) {
  const {
    register,
    watch,
    formState: { errors },
  } = form;
  const flexibleTimeline = watch("flexibleTimeline");

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startDate">Start Date</Label>
          <Input id="startDate" type="date" {...register("startDate")} />
          <FieldError message={errors.startDate?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="endDate">End Date</Label>
          <Input id="endDate" type="date" {...register("endDate")} />
          <FieldError message={errors.endDate?.message} />
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border-subtle p-4">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-border accent-brand-purple-500"
          {...register("flexibleTimeline")}
        />
        <div>
          <p className="text-body-sm font-medium">Flexible timeline</p>
          <p className="text-body-xs text-muted-foreground">
            Open to adjusting dates based on freelancer availability
          </p>
        </div>
      </label>
      {flexibleTimeline && (
        <p className="text-body-xs text-muted-foreground">
          Dates will be treated as preferred targets, not hard deadlines.
        </p>
      )}
    </div>
  );
}

export function ContractTypeStep({ form }: StepProps) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = form;
  const contractType = watch("contractType");

  const options = [
    {
      value: "fixed" as const,
      title: "Fixed Price",
      description: "Single project fee with defined milestones and deliverables.",
    },
    {
      value: "hourly" as const,
      title: "Hourly",
      description: "Pay by the hour with weekly or bi-weekly invoicing.",
    },
    {
      value: "retainer" as const,
      title: "Retainer",
      description: "Monthly commitment with a set number of hours per period.",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() =>
              setValue("contractType", opt.value, { shouldValidate: true })
            }
            className={`rounded-xl border p-4 text-left transition-fast ${
              contractType === opt.value
                ? "border-brand-purple-500/50 bg-brand-subtle"
                : "border-border-subtle hover:border-border-strong"
            }`}
          >
            <p className="text-body-sm font-semibold">{opt.title}</p>
            <p className="mt-1 text-body-xs text-muted-foreground">
              {opt.description}
            </p>
          </button>
        ))}
      </div>
      <FieldError message={errors.contractType?.message} />

      {contractType === "retainer" && (
        <div className="space-y-2">
          <Label htmlFor="retainerHours">Hours per Month</Label>
          <Input
            id="retainerHours"
            type="number"
            min={10}
            placeholder="e.g. 40"
            {...register("retainerHours")}
          />
          <FieldError message={errors.retainerHours?.message} />
        </div>
      )}
    </div>
  );
}

export function TeamRequirementsStep({ form }: StepProps) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = form;
  const experienceLevel = watch("experienceLevel");
  const locationPreference = watch("locationPreference");
  const timezoneOverlap = watch("timezoneOverlap");

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="teamSize">Number of Freelancers Needed</Label>
        <Input
          id="teamSize"
          type="number"
          min={1}
          max={20}
          {...register("teamSize")}
        />
        <FieldError message={errors.teamSize?.message} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Experience Level</Label>
          <Select
            value={experienceLevel}
            onValueChange={(v) =>
              setValue(
                "experienceLevel",
                v as ProjectCreateFormData["experienceLevel"],
                { shouldValidate: true }
              )
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="entry">Entry Level</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="expert">Expert</SelectItem>
              <SelectItem value="enterprise">Enterprise</SelectItem>
            </SelectContent>
          </Select>
          <FieldError message={errors.experienceLevel?.message} />
        </div>

        <div className="space-y-2">
          <Label>Location Preference</Label>
          <Select
            value={locationPreference}
            onValueChange={(v) =>
              setValue(
                "locationPreference",
                v as ProjectCreateFormData["locationPreference"],
                { shouldValidate: true }
              )
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="remote">Remote</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
              <SelectItem value="onsite">On-site</SelectItem>
              <SelectItem value="any">Any</SelectItem>
            </SelectContent>
          </Select>
          <FieldError message={errors.locationPreference?.message} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Timezone Overlap (optional)</Label>
        <Select
          value={timezoneOverlap || "none"}
          onValueChange={(v) =>
            setValue("timezoneOverlap", v === "none" ? "" : v)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select preference" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No preference</SelectItem>
            <SelectItem value="Americas (PT/ET)">Americas (PT/ET)</SelectItem>
            <SelectItem value="Europe (GMT/CET)">Europe (GMT/CET)</SelectItem>
            <SelectItem value="Asia-Pacific">Asia-Pacific</SelectItem>
            <SelectItem value="Flexible / Any">Flexible / Any</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="additionalRequirements">
          Additional Requirements (optional)
        </Label>
        <Textarea
          id="additionalRequirements"
          rows={3}
          placeholder="Security clearance, certifications, language requirements..."
          {...register("additionalRequirements")}
        />
        <FieldError message={errors.additionalRequirements?.message} />
      </div>
    </div>
  );
}

export function ReviewStep({ form }: StepProps) {
  const values = form.watch();

  const sections = [
    {
      title: "Basic Information",
      items: [
        { label: "Title", value: values.title },
        { label: "Priority", value: values.priority },
        { label: "Department", value: values.department },
        {
          label: "Description",
          value:
            values.description.length > 120
              ? `${values.description.slice(0, 120)}…`
              : values.description,
        },
      ],
    },
    {
      title: "Skills",
      items: [{ label: "Required", value: values.skills.join(", ") || "—" }],
    },
    {
      title: "Budget",
      items: [
        { label: "Type", value: values.budgetType },
        {
          label: "Amount",
          value: `$${values.budget?.toLocaleString() ?? 0}`,
        },
        ...(values.budgetType === "hourly"
          ? [
              {
                label: "Max hourly rate",
                value: `$${values.hourlyRateMax ?? 0}/hr`,
              },
            ]
          : []),
      ],
    },
    {
      title: "Timeline",
      items: [
        { label: "Start", value: values.startDate || "—" },
        { label: "End", value: values.endDate || "—" },
        {
          label: "Flexible",
          value: values.flexibleTimeline ? "Yes" : "No",
        },
      ],
    },
    {
      title: "Contract",
      items: [
        { label: "Type", value: values.contractType },
        ...(values.contractType === "retainer"
          ? [{ label: "Hours/month", value: String(values.retainerHours ?? "—") }]
          : []),
      ],
    },
    {
      title: "Team",
      items: [
        { label: "Freelancers", value: String(values.teamSize) },
        { label: "Experience", value: values.experienceLevel },
        { label: "Location", value: values.locationPreference },
        ...(values.timezoneOverlap
          ? [{ label: "Timezone", value: values.timezoneOverlap }]
          : []),
      ],
    },
  ];

  return (
    <div className="space-y-4">
      <p className="text-body-sm text-muted-foreground">
        Review your project details before publishing. You can go back to edit
        any section.
      </p>
      {sections.map((section) => (
        <div
          key={section.title}
          className="rounded-xl border border-border-subtle p-4"
        >
          <h4 className="mb-3 text-body-sm font-semibold">{section.title}</h4>
          <dl className="space-y-2">
            {section.items.map((item) => (
              <div key={item.label} className="flex gap-4 text-body-sm">
                <dt className="w-32 shrink-0 text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="min-w-0 flex-1 capitalize">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
