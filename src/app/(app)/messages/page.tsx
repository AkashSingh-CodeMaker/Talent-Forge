"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const MessagesLayout = dynamic(
  () =>
    import("@/features/messages/components/messages-layout").then((m) => ({
      default: m.MessagesLayout,
    })),
  {
    loading: () => (
      <div className="flex h-[calc(100vh-8rem)] gap-4" aria-busy="true" aria-label="Loading messages">
        <Skeleton className="hidden w-80 shrink-0 rounded-xl md:block" />
        <Skeleton className="flex-1 rounded-xl" />
      </div>
    ),
  }
);

export default function MessagesPage() {
  return <MessagesLayout />;
}
