"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { formatRelativeTime } from "@/lib/format";
import type { Conversation, ConversationParticipant } from "@/types";
import { cn } from "@/lib/utils";
import {
  AvatarWithStatus,
  OnlineStatusBadge,
} from "./online-status-badge";
import { useParticipantPresence } from "@/stores/messages-realtime-store";

interface ConversationItemProps {
  conversation: Conversation;
  otherParticipant: ConversationParticipant;
  isActive?: boolean;
  index?: number;
}

function ConversationItemInner({
  conversation,
  otherParticipant,
  isActive,
}: Omit<ConversationItemProps, "index">) {
  const presence = useParticipantPresence(otherParticipant.id);
  const status =
    presence !== "offline"
      ? presence
      : otherParticipant.presence ?? "offline";

  const preview =
    conversation.lastMessage.content ||
    (conversation.lastMessage.attachments.some((a) => a.kind === "voice")
      ? "🎤 Voice message"
      : conversation.lastMessage.attachments.length > 0
        ? "📎 Attachment"
        : "");

  return (
    <Link
      href={`/messages/${conversation.id}`}
      className={cn(
        "flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors",
        isActive
          ? "bg-brand-subtle/60 border border-brand-purple-500/20"
          : "hover:bg-muted/50"
      )}
    >
      <AvatarWithStatus status={status}>
        <UserAvatar
          name={otherParticipant.name}
          src={otherParticipant.avatar}
          size="md"
        />
      </AvatarWithStatus>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-body-sm font-medium">
            {otherParticipant.name}
          </p>
          <span className="shrink-0 text-caption text-muted-foreground">
            {formatRelativeTime(conversation.updatedAt)}
          </span>
        </div>

        {conversation.projectName && (
          <p className="truncate text-caption text-brand-purple-400/80">
            {conversation.projectName}
          </p>
        )}

        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p className="truncate text-body-xs text-muted-foreground">
            {preview}
          </p>
          {conversation.unreadCount > 0 && (
            <Badge className="h-5 min-w-5 shrink-0 rounded-full px-1.5 text-[10px]">
              {conversation.unreadCount}
            </Badge>
          )}
        </div>
      </div>

      <OnlineStatusBadge status={status} className="mt-2 hidden lg:flex" />
    </Link>
  );
}

export function ConversationItem({
  conversation,
  otherParticipant,
  isActive,
  index = 0,
}: ConversationItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.02, duration: 0.2 }}
    >
      <ConversationItemInner
        conversation={conversation}
        otherParticipant={otherParticipant}
        isActive={isActive}
      />
    </motion.div>
  );
}
