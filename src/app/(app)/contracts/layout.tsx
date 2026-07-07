import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contracts",
  description: "Manage freelancer contracts, milestones, signatures, and deliverables.",
  path: "/contracts",
  noIndex: true,
});

export default function ContractsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
