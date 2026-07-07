"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { EmptyState, PageLoader } from "./loading-spinner";
import { ErrorState } from "./error-state";

interface EmptyStateConfig {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
}

interface QueryStateProps {
  isLoading: boolean;
  isError?: boolean;
  isEmpty: boolean;
  onRetry?: () => void;
  loadingFallback?: ReactNode;
  emptyState: EmptyStateConfig;
  errorTitle?: string;
  errorDescription?: string;
  children: ReactNode;
}

/** Unified loading, error, and empty handling for React Query consumers. */
export function QueryState({
  isLoading,
  isError = false,
  isEmpty,
  onRetry,
  loadingFallback,
  emptyState,
  errorTitle,
  errorDescription,
  children,
}: QueryStateProps) {
  if (isLoading) {
    return <>{loadingFallback ?? <PageLoader />}</>;
  }

  if (isError) {
    return (
      <ErrorState
        title={errorTitle}
        description={errorDescription}
        onRetry={onRetry}
      />
    );
  }

  if (isEmpty) {
    return (
      <EmptyState
        title={emptyState.title}
        description={emptyState.description}
        icon={emptyState.icon}
        action={emptyState.action}
      />
    );
  }

  return <>{children}</>;
}
