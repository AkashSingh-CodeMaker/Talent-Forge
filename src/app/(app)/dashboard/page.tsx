"use client";

import dynamic from "next/dynamic";
import { DashboardSkeleton } from "@/components/shared";
import { useIsFreelancer } from "@/hooks/use-freelancer";

const DashboardContent = dynamic(
  () =>
    import("@/features/dashboard").then((m) => ({
      default: m.DashboardContent,
    })),
  { loading: () => <DashboardSkeleton /> }
);

const FreelancerDashboardContent = dynamic(
  () =>
    import("@/features/freelancer-dashboard").then((m) => ({
      default: m.FreelancerDashboardContent,
    })),
  { loading: () => <DashboardSkeleton /> }
);

export default function DashboardPage() {
  const isFreelancer = useIsFreelancer();
  return isFreelancer ? <FreelancerDashboardContent /> : <DashboardContent />;
}
