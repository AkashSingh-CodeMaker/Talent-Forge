"use client";

import { UserAvatar } from "@/components/shared";
import { formatRelativeTime } from "@/lib/format";
import type { Message } from "@/types";
import { cn } from "@/lib/utils";
import { MessageAttachments } from "./message-attachments";

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  showAvatar?: boolean;
}

export function MessageBubble({ message, isOwn, showAvatar }: MessageBubbleProps) {
  const hasContent = message.content.trim().length > 0;
  const hasAttachments = message.attachments.length > 0;

  return (
    <div
      className={cn(
        "group flex gap-2",
        isOwn ? "flex-row-reverse" : "flex-row"
      )}
    >
      {!isOwn && showAvatar && (
        <UserAvatar
          name={message.senderName}
          src={message.senderAvatar}
          size="sm"
          className="mt-1 shrink-0"
        />
      )}
      {!isOwn && showAvatar === false && <div className="w-8 shrink-0" />}

      <div
        className={cn(
          "max-w-[min(75%,520px)]",
          isOwn ? "items-end" : "items-start"
        )}
      >
        {!isOwn && showAvatar && (
          <p className="mb-1 px-1 text-caption font-medium text-muted-foreground">
            {message.senderName}
          </p>
        )}

        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 shadow-sm",
            isOwn
              ? "rounded-br-md bg-brand-purple-600 text-white"
              : "rounded-bl-md border border-border-subtle bg-surface/80"
          )}
        >
          {hasContent && (
            <p className="whitespace-pre-wrap break-words text-body-sm leading-relaxed">
              {message.content}
            </p>
          )}
          {hasAttachments && (
            <MessageAttachments
              attachments={message.attachments}
              isOwn={isOwn}
            />
          )}
        </div>

        <p
          className={cn(
            "mt-1 px-1 text-caption opacity-0 transition-opacity group-hover:opacity-100",
            isOwn ? "text-right text-muted-foreground" : "text-muted-foreground"
          )}
        >
          {formatRelativeTime(message.createdAt)}
        </p>
      </div>
    </div>
  );
}
