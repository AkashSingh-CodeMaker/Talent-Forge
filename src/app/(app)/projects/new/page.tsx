"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PageLoader } from "@/components/shared";
import { CreateProjectWizard } from "@/features/projects/components/create-project";
import { useIsFreelancer } from "@/hooks/use-freelancer";

export default function CreateProjectPage() {
  const isFreelancer = useIsFreelancer();
  const router = useRouter();

  useEffect(() => {
    if (isFreelancer) router.replace("/projects");
  }, [isFreelancer, router]);

  if (isFreelancer) return <PageLoader />;

  return <CreateProjectWizard />;
}
