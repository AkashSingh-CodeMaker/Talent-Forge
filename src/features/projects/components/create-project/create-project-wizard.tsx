"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useFreelancerSkills, useCreateProject } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import {
  PROJECT_CREATE_DEFAULT_VALUES,
  PROJECT_CREATE_STEPS,
  projectCreateSchema,
  type ProjectCreateFormData,
} from "@/lib/project-create-schema";
import { useProjectDraft } from "@/features/projects/hooks/use-project-draft";
import { StepProgress } from "./step-progress";
import {
  BasicInfoStep,
  SkillsStep,
  BudgetStep,
  TimelineStep,
  ContractTypeStep,
  TeamRequirementsStep,
  ReviewStep,
} from "./create-project-steps";
import { formatRelativeTime } from "@/lib/format";

export function CreateProjectWizard() {
  const router = useRouter();
  const { data: skillOptions } = useFreelancerSkills();
  const createProject = useCreateProject();
  const { persistDraft, discardDraft, draftSavedAt, getInitialValues } =
    useProjectDraft();

  const { values: initialValues, step: initialStep } = getInitialValues();
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [completedSteps, setCompletedSteps] = useState<number[]>(() =>
    Array.from({ length: initialStep }, (_, i) => i)
  );

  const form = useForm<ProjectCreateFormData>({
    resolver: zodResolver(projectCreateSchema) as Resolver<ProjectCreateFormData>,
    defaultValues: initialValues,
    mode: "onChange",
  });

  const watchedValues = useWatch({ control: form.control });
  const debouncedValues = useDebounce(watchedValues, 600);

  useEffect(() => {
    if (debouncedValues) {
      persistDraft(debouncedValues as ProjectCreateFormData, currentStep);
    }
  }, [debouncedValues, currentStep, persistDraft]);

  const validateCurrentStep = useCallback(async (): Promise<boolean> => {
    const step = PROJECT_CREATE_STEPS[currentStep];
    if (step.fields.length === 0) return true;

    const allValues = form.getValues();
    const stepValues: Record<string, unknown> = {};
    for (const field of step.fields) {
      stepValues[field] = allValues[field];
    }

    const result = step.schema.safeParse(stepValues);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ProjectCreateFormData;
        form.setError(field, { type: "manual", message: issue.message });
      }
      return false;
    }
    return true;
  }, [currentStep, form]);

  const goNext = async () => {
    const valid = await validateCurrentStep();
    if (!valid) return;
    setCompletedSteps((prev) =>
      prev.includes(currentStep) ? prev : [...prev, currentStep]
    );
    setCurrentStep((s) => Math.min(s + 1, PROJECT_CREATE_STEPS.length - 1));
  };

  const goBack = () => {
    setCurrentStep((s) => Math.max(s - 1, 0));
  };

  const handleSaveDraft = async () => {
    persistDraft(form.getValues(), currentStep);
    toast.success("Draft saved");
  };

  const handleDiscardDraft = () => {
    discardDraft();
    form.reset(PROJECT_CREATE_DEFAULT_VALUES);
    setCurrentStep(0);
    setCompletedSteps([]);
    toast.info("Draft discarded");
  };

  const handlePublish = async () => {
    const result = projectCreateSchema.safeParse(form.getValues());
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ProjectCreateFormData;
        form.setError(field, { type: "manual", message: issue.message });
      }
      toast.error("Please fix validation errors before publishing");
      return;
    }

    createProject.mutate(form.getValues(), {
      onSuccess: (project) => {
        discardDraft();
        toast.success("Project published successfully!");
        router.push(`/projects/${project.id}`);
      },
      onError: () => {
        toast.error("Failed to publish project");
      },
    });
  };

  const step = PROJECT_CREATE_STEPS[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === PROJECT_CREATE_STEPS.length - 1;

  const renderStep = () => {
    switch (step.key) {
      case "basic":
        return <BasicInfoStep form={form} />;
      case "skills":
        return (
          <SkillsStep form={form} skillOptions={skillOptions ?? []} />
        );
      case "budget":
        return <BudgetStep form={form} />;
      case "timeline":
        return <TimelineStep form={form} />;
      case "contract":
        return <ContractTypeStep form={form} />;
      case "team":
        return <TeamRequirementsStep form={form} />;
      case "review":
        return <ReviewStep form={form} />;
      default:
        return null;
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Button variant="ghost" size="sm" asChild className="-ml-2 mb-2">
            <Link href="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to projects
            </Link>
          </Button>
          <h1 className="text-heading-lg font-bold">Create Project</h1>
          <p className="text-body-sm text-muted-foreground">
            Set up a new freelance project in {PROJECT_CREATE_STEPS.length} steps
          </p>
        </div>
        <div className="flex items-center gap-2">
          {draftSavedAt && (
            <Badge variant="secondary" className="text-caption">
              Draft saved {formatRelativeTime(draftSavedAt)}
            </Badge>
          )}
          <Button variant="outline" size="sm" onClick={handleSaveDraft}>
            <Save className="mr-2 h-4 w-4" />
            Save draft
          </Button>
          <Button variant="ghost" size="sm" onClick={handleDiscardDraft}>
            <Trash2 className="mr-2 h-4 w-4" />
            Discard
          </Button>
        </div>
      </div>

      <StepProgress
        currentStep={currentStep}
        completedSteps={completedSteps}
      />

      <Card variant="glass">
        <CardHeader className="border-b border-border-subtle">
          <CardTitle className="text-heading-sm">{step.title}</CardTitle>
          <p className="text-body-sm text-muted-foreground">
            {step.description}
          </p>
        </CardHeader>
        <CardContent className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.key}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={goBack}
          disabled={isFirst}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        {isLast ? (
          <Button
            type="button"
            onClick={handlePublish}
            disabled={createProject.isPending}
          >
            {createProject.isPending ? "Publishing…" : "Publish Project"}
          </Button>
        ) : (
          <Button type="button" onClick={goNext}>
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
