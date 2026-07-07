import type { MESSAGE_STATUSES } from "@/lib/constants";
import type { ID } from "./common";

export type MessageStatus = (typeof MESSAGE_STATUSES)[number];

export type PresenceStatus = "online" | "away" | "offline";

export type MessageAttachmentKind = "file" | "image" | "voice";

export interface MessageAttachment {
  id: ID;
  name: string;
  url: string;
  size: number;
  type: string;
  kind?: MessageAttachmentKind;
  durationMs?: number;
  waveform?: number[];
}

export interface Message {
  id: ID;
  conversationId: ID;
  senderId: ID;
  senderName: string;
  senderAvatar?: string;
  content: string;
  status: MessageStatus;
  attachments: MessageAttachment[];
  createdAt: string;
  editedAt?: string;
}

export interface ConversationParticipant {
  id: ID;
  name: string;
  avatar?: string;
  role: string;
  presence?: PresenceStatus;
  lastSeenAt?: string;
}

export interface Conversation {
  id: ID;
  companyId?: ID;
  participants: ConversationParticipant[];
  lastMessage: Message;
  unreadCount: number;
  projectId?: ID;
  projectName?: string;
  updatedAt: string;
}

export interface ConversationFilters {
  query?: string;
  unreadOnly?: boolean;
  companyId?: ID;
  freelancerId?: ID;
  participantId?: ID;
}

export interface SendMessagePayload {
  content: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  attachments?: MessageAttachment[];
}
