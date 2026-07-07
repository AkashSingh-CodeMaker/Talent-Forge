"use client";

import { create } from "zustand";
import type { PresenceStatus } from "@/types";

interface MessagesRealtimeState {
  typingByConversation: Record<string, string[]>;
  presence: Record<string, PresenceStatus>;
  setTyping: (conversationId: string, users: string[]) => void;
  setPresence: (userId: string, status: PresenceStatus) => void;
  initPresence: (map: Record<string, PresenceStatus>) => void;
}

export const useMessagesRealtimeStore = create<MessagesRealtimeState>((set) => ({
  typingByConversation: {},
  presence: {},
  setTyping: (conversationId, users) =>
    set((state) => ({
      typingByConversation: {
        ...state.typingByConversation,
        [conversationId]: users,
      },
    })),
  setPresence: (userId, status) =>
    set((state) => ({
      presence: { ...state.presence, [userId]: status },
    })),
  initPresence: (map) => set({ presence: map }),
}));

export function useTypingUsers(conversationId: string): string[] {
  return useMessagesRealtimeStore(
    (s) => s.typingByConversation[conversationId] ?? []
  );
}

export function useParticipantPresence(userId: string): PresenceStatus {
  return useMessagesRealtimeStore(
    (s) => s.presence[userId] ?? "offline"
  );
}
