"use client";

import { useEffect, useRef } from "react";
import { format, isSameDay } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message } from "@/types";
import { MessageBubble } from "./message-bubble";

interface MessageListProps {
  messages: Message[];
  currentUserId?: string;
}

function DateSeparator({ date }: { date: string }) {
  return (
    <div className="relative my-4 flex items-center justify-center">
      <div className="absolute inset-x-0 top-1/2 h-px bg-border-subtle" />
      <span className="relative rounded-full border border-border-subtle bg-surface px-3 py-0.5 text-caption text-muted-foreground">
        {format(new Date(date), "MMMM d, yyyy")}
      </span>
    </div>
  );
}

export function MessageList({ messages, currentUserId }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  return (
    <ScrollArea className="flex-1 px-4">
      <div className="space-y-3 py-4">
        {messages.map((message, index) => {
          const isOwn = message.senderId === currentUserId;
          const prev = messages[index - 1];
          const showDate =
            !prev ||
            !isSameDay(new Date(prev.createdAt), new Date(message.createdAt));
          const showAvatar =
            !isOwn &&
            (!prev ||
              prev.senderId !== message.senderId ||
              showDate);

          return (
            <div key={message.id}>
              {showDate && <DateSeparator date={message.createdAt} />}
              <MessageBubble
                message={message}
                isOwn={isOwn}
                showAvatar={showAvatar}
              />
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  );
}
