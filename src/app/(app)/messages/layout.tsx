import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Messages",
  description: "Real-time messaging with clients and freelancers on TalentForge.",
  path: "/messages",
  noIndex: true,
});

export default function MessagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
