"use client";

import dynamic from "next/dynamic";
import { DashboardSkeleton } from "@/components/shared";

const PaymentDashboard = dynamic(
  () =>
    import("@/features/payments/components/payment-dashboard").then((m) => ({
      default: m.PaymentDashboard,
    })),
  { loading: () => <DashboardSkeleton /> }
);

export default function PaymentsPage() {
  return <PaymentDashboard />;
}
