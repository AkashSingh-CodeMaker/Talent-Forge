import {
  MockApiError,
  paginate,
  simulateDelay,
} from "../client";
import {
  getMessagesByConversation,
  getOtherParticipant,
  INCOMING_MESSAGE_TEMPLATES,
  mockConversations,
  mockMessages,
  mockPresence,
} from "../data/messages";
import type {
  Conversation,
  ConversationFilters,
  Message,
  MessageAttachment,
  PaginationParams,
  PresenceStatus,
  SendMessagePayload,
} from "@/types";

/** Mutable presence overrides for mock realtime */
const presenceOverrides: Record<string, PresenceStatus> = { ...mockPresence };

export async function getConversations(
  filters: ConversationFilters & PaginationParams = {}
) {
  await simulateDelay();

  let results = [...mockConversations].map((conv) => ({
    ...conv,
    participants: conv.participants.map((p) => ({
      ...p,
      presence: presenceOverrides[p.id] ?? p.presence ?? "offline",
    })),
  }));

  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (c) =>
        c.projectName?.toLowerCase().includes(q) ||
        c.participants.some((p) => p.name.toLowerCase().includes(q)) ||
        c.lastMessage.content.toLowerCase().includes(q)
    );
  }

  if (filters.unreadOnly) {
    results = results.filter((c) => c.unreadCount > 0);
  }

  if (filters.companyId) {
    results = results.filter((c) => c.companyId === filters.companyId);
  }

  if (filters.participantId) {
    results = results.filter((c) =>
      c.participants.some((p) => p.id === filters.participantId)
    );
  }

  results.sort(
    (a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  return paginate(results, filters.page, filters.limit);
}

export async function getConversationById(id: string): Promise<Conversation> {
  await simulateDelay();
  const conversation = mockConversations.find((c) => c.id === id);
  if (!conversation) throw new MockApiError("Conversation not found", 404);
  return {
    ...conversation,
    participants: conversation.participants.map((p) => ({
      ...p,
      presence: presenceOverrides[p.id] ?? p.presence ?? "offline",
    })),
  };
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  await simulateDelay(200);
  return getMessagesByConversation(conversationId).sort(
    (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

export async function sendMessage(
  conversationId: string,
  payload: SendMessagePayload
): Promise<Message> {
  await simulateDelay(300);

  const message: Message = {
    id: `msg-${Date.now()}`,
    conversationId,
    senderId: payload.senderId,
    senderName: payload.senderName,
    senderAvatar: payload.senderAvatar,
    content: payload.content,
    status: "read",
    attachments: payload.attachments ?? [],
    createdAt: new Date().toISOString(),
  };

  mockMessages.push(message);

  const conversation = mockConversations.find((c) => c.id === conversationId);
  if (conversation) {
    conversation.lastMessage = message;
    conversation.updatedAt = message.createdAt;
  }

  return message;
}

export async function markConversationRead(
  conversationId: string,
  readerId: string
): Promise<void> {
  await simulateDelay(100);

  const conversation = mockConversations.find((c) => c.id === conversationId);
  if (!conversation) return;

  conversation.unreadCount = 0;
  getMessagesByConversation(conversationId).forEach((msg) => {
    if (msg.senderId !== readerId && msg.status === "unread") {
      msg.status = "read";
    }
  });
}

export async function getUnreadCount(): Promise<number> {
  await simulateDelay(100);
  return mockConversations.reduce((sum, c) => sum + c.unreadCount, 0);
}

export async function getPresence(
  userIds: string[]
): Promise<Record<string, PresenceStatus>> {
  await simulateDelay(50);
  return Object.fromEntries(
    userIds.map((id) => [id, presenceOverrides[id] ?? mockPresence[id] ?? "offline"])
  );
}

export function updatePresence(userId: string, status: PresenceStatus) {
  presenceOverrides[userId] = status;
  const conv = mockConversations.find((c) =>
    c.participants.some((p) => p.id === userId)
  );
  if (conv) {
    const participant = conv.participants.find((p) => p.id === userId);
    if (participant) participant.presence = status;
  }
}

export async function simulateIncomingMessage(
  conversationId: string,
  excludeUserId: string
): Promise<Message | null> {
  if (Math.random() > 0.35) return null;

  const conversation = mockConversations.find((c) => c.id === conversationId);
  if (!conversation) return null;

  const sender = getOtherParticipant(conversation, excludeUserId);
  if (!sender || sender.id === excludeUserId) return null;

  const content =
    INCOMING_MESSAGE_TEMPLATES[
      Math.floor(Math.random() * INCOMING_MESSAGE_TEMPLATES.length)
    ];

  const message: Message = {
    id: `msg-${Date.now()}`,
    conversationId,
    senderId: sender.id,
    senderName: sender.name,
    senderAvatar: sender.avatar,
    content,
    status: "unread",
    attachments: [],
    createdAt: new Date().toISOString(),
  };

  mockMessages.push(message);
  conversation.lastMessage = message;
  conversation.updatedAt = message.createdAt;
  conversation.unreadCount += 1;

  return message;
}

export function createMockAttachment(file: File): MessageAttachment {
  const isImage = file.type.startsWith("image/");
  return {
    id: `att-${Date.now()}`,
    name: file.name,
    url: URL.createObjectURL(file),
    size: file.size,
    type: file.type,
    kind: isImage ? "image" : "file",
  };
}

export function createMockVoiceAttachment(
  durationMs: number,
  waveform: number[]
): MessageAttachment {
  return {
    id: `att-voice-${Date.now()}`,
    name: "voice-note.webm",
    url: "#",
    size: Math.round(durationMs * 4),
    type: "audio/webm",
    kind: "voice",
    durationMs,
    waveform,
  };
}

export function simulatePresenceTick(): { userId: string; status: PresenceStatus } | null {
  const ids = Object.keys(presenceOverrides);
  if (!ids.length) return null;
  const userId = ids[Math.floor(Math.random() * ids.length)];
  const statuses: PresenceStatus[] = ["online", "away", "online", "online"];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  updatePresence(userId, status);
  return { userId, status };
}
