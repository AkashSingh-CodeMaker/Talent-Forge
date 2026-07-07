"use client";

import { use } from "react";
import { ContractDetailView } from "@/features/contracts/components/contract-detail-view";

export default function ContractDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <ContractDetailView id={id} />;
}
