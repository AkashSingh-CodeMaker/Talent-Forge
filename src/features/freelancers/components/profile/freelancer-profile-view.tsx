"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PageLoader } from "@/components/shared";
import { useFreelancerProfile } from "@/hooks/use-api";
import {
  ProfileContent,
} from "./profile-content";
import {
  ProfileCoverHeader,
  ProfileSidebar,
} from "./profile-cover-header";

interface FreelancerProfileViewProps {
  id: string;
  backHref?: string;
  backLabel?: string;
}

export function FreelancerProfileView({
  id,
  backHref = "/freelancers",
  backLabel = "Back to freelancers",
}: FreelancerProfileViewProps) {
  const { data: profile, isLoading } = useFreelancerProfile(id);

  if (isLoading) return <PageLoader />;
  if (!profile) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-6xl space-y-6"
    >
      <Button variant="ghost" size="sm" asChild>
        <Link href={backHref}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          {backLabel}
        </Link>
      </Button>

      <ProfileCoverHeader profile={profile} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <ProfileContent profile={profile} />
        <aside className="hidden lg:block">
          <ProfileSidebar profile={profile} />
        </aside>
      </div>
    </motion.div>
  );
}
