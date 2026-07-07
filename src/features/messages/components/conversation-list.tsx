"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PageLoader } from "@/components/shared";
import { useConversations } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-mounted";
import { useUser } from "@/stores/auth-store";
import { getOtherParticipant } from "@/mock-api/data/messages";
import { ConversationItem } from "./conversation-item";

interface ConversationListProps {
  activeId?: string | null;
}

export function ConversationList({ activeId }: ConversationListProps) {
  const user = useUser();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);
  const { data, isLoading } = useConversations({
    query: debouncedSearch || undefined,
    limit: 30,
  });

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border-subtle p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations…"
            className="h-9 rounded-lg border-border-subtle bg-background/50 pl-9"
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        {isLoading ? (
          <div className="p-4">
            <PageLoader />
          </div>
        ) : data?.data.length === 0 ? (
          <p className="p-4 text-center text-body-sm text-muted-foreground">
            No conversations found
          </p>
        ) : (
          <div className="p-2 space-y-0.5">
            {data?.data.map((conversation, i) => {
              const other = getOtherParticipant(
                conversation,
                user?.id ?? ""
              );
              return (
                <ConversationItem
                  key={conversation.id}
                  conversation={conversation}
                  otherParticipant={other}
                  isActive={conversation.id === activeId}
                  index={i}
                />
              );
            })}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
