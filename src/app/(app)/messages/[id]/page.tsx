"use client";

import { use } from "react";
import { MessagesLayout } from "@/features/messages/components/messages-layout";

export default function ConversationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return <MessagesLayout activeConversationId={id} />;
}
