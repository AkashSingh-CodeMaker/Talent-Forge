"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PROJECT_CREATE_STEPS } from "@/lib/project-create-schema";

interface StepProgressProps {
  currentStep: number;
  completedSteps: number[];
  className?: string;
}

export function StepProgress({
  currentStep,
  completedSteps,
  className,
}: StepProgressProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Desktop stepper */}
      <div className="hidden lg:block">
        <div className="flex items-center justify-between">
          {PROJECT_CREATE_STEPS.map((step, index) => {
            const isCompleted = completedSteps.includes(index);
            const isCurrent = index === currentStep;
            const isUpcoming = index > currentStep && !isCompleted;

            return (
              <div key={step.key} className="flex flex-1 items-center">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full border-2 text-body-sm font-semibold transition-all",
                      isCompleted &&
                        "border-brand-purple-500 bg-brand-purple-500 text-white",
                      isCurrent &&
                        "border-brand-purple-500 bg-brand-subtle text-brand-purple-400 elevation-glow-brand",
                      isUpcoming &&
                        "border-border-subtle bg-surface text-muted-foreground"
                    )}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <div className="max-w-[88px] text-center">
                    <p
                      className={cn(
                        "text-caption font-medium leading-tight",
                        isCurrent ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {step.title}
                    </p>
                  </div>
                </div>
                {index < PROJECT_CREATE_STEPS.length - 1 && (
                  <div
                    className={cn(
                      "mx-2 h-0.5 flex-1 transition-colors",
                      isCompleted ? "bg-brand-purple-500" : "bg-border-subtle"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile progress */}
      <div className="lg:hidden">
        <div className="mb-2 flex items-center justify-between text-body-sm">
          <span className="font-medium">
            Step {currentStep + 1} of {PROJECT_CREATE_STEPS.length}
          </span>
          <span className="text-muted-foreground">
            {PROJECT_CREATE_STEPS[currentStep].title}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-brand-gradient transition-all duration-300"
            style={{
              width: `${((currentStep + 1) / PROJECT_CREATE_STEPS.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
