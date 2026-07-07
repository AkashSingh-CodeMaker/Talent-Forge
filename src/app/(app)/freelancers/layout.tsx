import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Find Talent",
  description: "Search and hire verified freelancers by skill, rate, experience, and availability.",
  path: "/freelancers",
});

export default function FreelancersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
