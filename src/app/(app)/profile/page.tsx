"use client";

import { PageLoader } from "@/components/shared";
import { FreelancerProfileView } from "@/features/freelancers/components/profile/freelancer-profile-view";
import { useFreelancerId, useIsFreelancer } from "@/hooks/use-freelancer";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProfilePage() {
  const freelancerId = useFreelancerId();
  const isFreelancer = useIsFreelancer();
  const router = useRouter();

  useEffect(() => {
    if (!isFreelancer) router.replace("/dashboard");
  }, [isFreelancer, router]);

  if (!isFreelancer) return <PageLoader />;

  return (
    <FreelancerProfileView
      id={freelancerId}
      backHref="/dashboard"
      backLabel="Back to dashboard"
    />
  );
}
