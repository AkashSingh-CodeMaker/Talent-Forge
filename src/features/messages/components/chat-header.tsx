"use client";

import Link from "next/link";
import { ArrowLeft, Hash, MoreHorizontal, Phone, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/shared";
import type { ConversationParticipant } from "@/types";
import {
  AvatarWithStatus,
  OnlineStatusBadge,
} from "./online-status-badge";
import { useParticipantPresence } from "@/stores/messages-realtime-store";

interface ChatHeaderProps {
  participant: ConversationParticipant;
  projectName?: string;
  showBack?: boolean;
}

export function ChatHeader({
  participant,
  projectName,
  showBack,
}: ChatHeaderProps) {
  const presence = useParticipantPresence(participant.id);
  const status = presence !== "offline" ? presence : participant.presence ?? "offline";

  return (
    <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
      {showBack && (
        <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 md:hidden" asChild>
          <Link href="/messages">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
      )}

      <AvatarWithStatus status={status}>
        <UserAvatar name={participant.name} src={participant.avatar} size="md" />
      </AvatarWithStatus>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h2 className="truncate text-body-sm font-semibold">
            {participant.name}
          </h2>
          <OnlineStatusBadge status={status} showLabel className="hidden sm:flex" />
        </div>
        {projectName && (
          <p className="flex items-center gap-1 truncate text-caption text-muted-foreground">
            <Hash className="h-3 w-3 shrink-0" />
            {projectName}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8 hidden sm:flex">
          <Phone className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 hidden sm:flex">
          <Video className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
