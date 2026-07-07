"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { CardGridSkeleton } from "@/components/shared";

const TalentSearchPage = dynamic(
  () =>
    import("@/features/freelancers/components/talent-search").then((m) => ({
      default: m.TalentSearchPage,
    })),
  { loading: () => <CardGridSkeleton count={9} columns="sm:grid-cols-2 lg:grid-cols-3" /> }
);

export default function FreelancersPage() {
  return (
    <Suspense fallback={<CardGridSkeleton count={9} columns="sm:grid-cols-2 lg:grid-cols-3" />}>
      <TalentSearchPage />
    </Suspense>
  );
}
