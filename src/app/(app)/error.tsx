"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/shared";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[AppError]", error);
  }, [error]);

  return (
    <ErrorState
      title="Unable to load this page"
      description={error.message || "An unexpected error occurred."}
      onRetry={reset}
    />
  );
}
