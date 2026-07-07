"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/shared";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[AdminError]", error);
  }, [error]);

  return (
    <ErrorState
      title="Admin module error"
      description={error.message || "Something went wrong in the admin panel."}
      onRetry={reset}
    />
  );
}
