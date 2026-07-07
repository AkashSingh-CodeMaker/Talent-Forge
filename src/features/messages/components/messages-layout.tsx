"use client";

import { cn } from "@/lib/utils";
import { ConversationList } from "./conversation-list";
import { ChatWindow, ChatEmptyState } from "./chat-window";

interface MessagesLayoutProps {
  activeConversationId?: string | null;
}

export function MessagesLayout({ activeConversationId }: MessagesLayoutProps) {
  return (
    <div className="-mx-4 -mt-4 flex h-[calc(100vh-4.5rem)] overflow-hidden border border-border-subtle bg-surface/30 lg:-mx-6 lg:-mt-6 lg:h-[calc(100vh-5rem)] lg:rounded-xl">
      <aside
        className={cn(
          "flex w-full shrink-0 flex-col border-r border-border-subtle bg-surface/50 md:max-w-[320px] md:w-[280px] lg:w-[300px]",
          activeConversationId && "hidden md:flex"
        )}
      >
        <div className="border-b border-border-subtle px-4 py-3">
          <h1 className="text-heading-sm font-bold">Messages</h1>
          <p className="text-caption text-muted-foreground">
            Direct messages & project threads
          </p>
        </div>
        <ConversationList activeId={activeConversationId} />
      </aside>

      <main
        className={cn(
          "min-w-0 flex-1 flex-col",
          activeConversationId ? "flex" : "hidden md:flex"
        )}
      >
        {activeConversationId ? (
          <ChatWindow conversationId={activeConversationId} />
        ) : (
          <ChatEmptyState />
        )}
      </main>
    </div>
  );
}
