"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { messagesApi } from "@/mock-api";
import { queryKeys } from "@/hooks/use-api";
import { useMessagesRealtimeStore } from "@/stores/messages-realtime-store";
import { mockPresence } from "@/mock-api/data/messages";

interface UseMessageRealtimeOptions {
  conversationId: string | null;
  currentUserId?: string;
  otherParticipantId?: string;
  otherParticipantName?: string;
}

export function useMessageRealtime({
  conversationId,
  currentUserId,
  otherParticipantId,
  otherParticipantName,
}: UseMessageRealtimeOptions) {
  const queryClient = useQueryClient();
  const initPresence = useMessagesRealtimeStore((s) => s.initPresence);
  const setTyping = useMessagesRealtimeStore((s) => s.setTyping);
  const setPresence = useMessagesRealtimeStore((s) => s.setPresence);

  useEffect(() => {
    initPresence({ ...mockPresence });
  }, [initPresence]);

  useEffect(() => {
    const presenceInterval = setInterval(() => {
      const update = messagesApi.simulatePresenceTick();
      if (update) setPresence(update.userId, update.status);
    }, 20000);

    return () => clearInterval(presenceInterval);
  }, [setPresence]);

  useEffect(() => {
    if (!conversationId || !otherParticipantName) return;

    let typingTimeout: ReturnType<typeof setTimeout>;
    let scheduleTimeout: ReturnType<typeof setTimeout>;

    const scheduleTyping = () => {
      scheduleTimeout = setTimeout(
        () => {
          setTyping(conversationId, [otherParticipantName]);
          typingTimeout = setTimeout(() => {
            setTyping(conversationId, []);
            scheduleTyping();
          }, 2800);
        },
        10000 + Math.random() * 15000
      );
    };

    scheduleTyping();

    return () => {
      clearTimeout(scheduleTimeout);
      clearTimeout(typingTimeout);
      setTyping(conversationId, []);
    };
  }, [conversationId, otherParticipantName, setTyping]);

  useEffect(() => {
    if (!conversationId || !currentUserId) return;

    const messageInterval = setInterval(async () => {
      const msg = await messagesApi.simulateIncomingMessage(
        conversationId,
        currentUserId
      );
      if (msg) {
        queryClient.invalidateQueries({
          queryKey: queryKeys.messages.messages(conversationId),
        });
        queryClient.invalidateQueries({
          queryKey: queryKeys.messages.conversations(),
        });
        if (otherParticipantId) {
          setPresence(otherParticipantId, "online");
        }
      }
    }, 35000);

    return () => clearInterval(messageInterval);
  }, [
    conversationId,
    currentUserId,
    otherParticipantId,
    queryClient,
    setPresence,
  ]);
}
