"use client";

import { useEffect } from "react";
import { MessageSquare } from "lucide-react";
import { PageLoader } from "@/components/shared";
import {
  useConversation,
  useMarkConversationRead,
  useMessages,
  useSendMessage,
} from "@/hooks/use-api";
import { useMessageRealtime } from "@/hooks/use-message-realtime";
import { useTypingUsers } from "@/stores/messages-realtime-store";
import { useUser } from "@/stores/auth-store";
import { getOtherParticipant } from "@/mock-api/data/messages";
import { ChatHeader } from "./chat-header";
import { MessageComposer } from "./message-composer";
import { MessageList } from "./message-list";
import { TypingIndicator } from "./typing-indicator";

interface ChatWindowProps {
  conversationId: string;
}

export function ChatWindow({ conversationId }: ChatWindowProps) {
  const user = useUser();
  const { data: conversation, isLoading: convLoading } =
    useConversation(conversationId);
  const { data: messages, isLoading: msgLoading } = useMessages(conversationId);
  const sendMessage = useSendMessage();
  const markRead = useMarkConversationRead();

  const otherParticipant = conversation
    ? getOtherParticipant(conversation, user?.id ?? "")
    : undefined;

  useMessageRealtime({
    conversationId,
    currentUserId: user?.id,
    otherParticipantId: otherParticipant?.id,
    otherParticipantName: otherParticipant?.name,
  });

  const typingUsers = useTypingUsers(conversationId).filter(
    (name) => name !== `${user?.firstName} ${user?.lastName}`
  );

  useEffect(() => {
    if (!user?.id || !conversationId) return;
    markRead.mutate({ conversationId, readerId: user.id });
  }, [conversationId, user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (convLoading || msgLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <PageLoader />
      </div>
    );
  }

  if (!conversation || !otherParticipant) return null;

  const handleSend = (content: string, attachments: import("@/types").MessageAttachment[]) => {
    if (!user) return;
    sendMessage.mutate({
      conversationId,
      content,
      attachments,
      senderId: user.id,
      senderName: `${user.firstName} ${user.lastName}`,
      senderAvatar: user.avatar,
    });
  };

  return (
    <div className="flex h-full flex-col">
      <ChatHeader
        participant={otherParticipant}
        projectName={conversation.projectName}
        showBack
      />
      <MessageList messages={messages ?? []} currentUserId={user?.id} />
      <TypingIndicator users={typingUsers} />
      <MessageComposer
        onSend={handleSend}
        isSending={sendMessage.isPending}
      />
    </div>
  );
}

interface ChatEmptyStateProps {
  className?: string;
}

export function ChatEmptyState({ className }: ChatEmptyStateProps) {
  return (
    <div
      className={`flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center ${className ?? ""}`}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-subtle">
        <MessageSquare className="h-8 w-8 text-brand-purple-400" />
      </div>
      <div>
        <h3 className="text-heading-sm font-semibold">Your messages</h3>
        <p className="mt-1 max-w-sm text-body-sm text-muted-foreground">
          Select a conversation from the sidebar or start chatting with your
          team and freelancers.
        </p>
      </div>
    </div>
  );
}
