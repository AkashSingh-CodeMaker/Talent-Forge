import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const LandingPage = dynamic(
  () => import("@/features/landing").then((m) => ({ default: m.LandingPage })),
  {
    loading: () => (
      <div className="min-h-screen space-y-8 p-8" aria-busy="true" aria-label="Loading">
        <Skeleton className="mx-auto h-12 w-96 max-w-full" />
        <Skeleton className="mx-auto h-6 w-72 max-w-full" />
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      </div>
    ),
  }
);

export default function Page() {
  return <LandingPage />;
}
