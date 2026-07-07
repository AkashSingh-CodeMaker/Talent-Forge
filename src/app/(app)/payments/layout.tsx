import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Payments",
  description: "Track earnings, invoices, escrow, withdrawals, and transaction history.",
  path: "/payments",
  noIndex: true,
});

export default function PaymentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
