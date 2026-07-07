import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "TalentForge",
  description:
    "Premium freelance marketplace connecting companies with verified contract professionals. Hire top talent or find your next project.",
  path: "/",
  keywords: ["hire freelancers", "freelance marketplace", "contract talent"],
});

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
