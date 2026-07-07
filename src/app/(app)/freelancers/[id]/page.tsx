"use client";

import { use } from "react";
import { FreelancerProfileView } from "@/features/freelancers/components/profile";

export default function FreelancerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <FreelancerProfileView id={id} />;
}
