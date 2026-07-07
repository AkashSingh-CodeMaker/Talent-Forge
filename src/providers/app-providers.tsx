"use client";

import { Toaster } from "@/components/ui/sonner";
import { ErrorBoundary } from "@/components/shared";
import { QueryProvider } from "./query-provider";
import { ThemeProvider } from "./theme-provider";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <ErrorBoundary fallbackDescription="The application encountered an unexpected error.">
          {children}
        </ErrorBoundary>
        <Toaster richColors closeButton position="top-right" />
      </QueryProvider>
    </ThemeProvider>
  );
}
