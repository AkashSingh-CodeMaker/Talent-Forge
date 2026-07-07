import type { Conversation, Message, PresenceStatus } from "@/types";
import {
  mockMessages as generatedMessages,
} from "./generated/messages.data";
import { mockConversations as generatedConversationsData } from "./generated/conversations.data";
import { DEMO_CONVERSATION_COUNT, DEMO_MESSAGE_COUNT } from "./demo-seed";

const voiceWaveform = [
  0.2, 0.45, 0.7, 0.55, 0.85, 0.4, 0.65, 0.9, 0.35, 0.6, 0.75, 0.5, 0.8, 0.3,
  0.55, 0.7, 0.45, 0.6, 0.85, 0.4,
];

const demoMessages: Message[] = [
  {
    id: "msg-1",
    conversationId: "conv-1",
    senderId: "user-2",
    senderName: "Marcus Johnson",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    content:
      "Hey Sarah! 👋 I've completed the GraphQL schema design for the payment endpoints. Ready for your review when you have a moment.",
    status: "read",
    attachments: [
      {
        id: "att-1",
        name: "graphql-schema-v2.pdf",
        url: "#",
        size: 245000,
        type: "application/pdf",
        kind: "file",
      },
    ],
    createdAt: "2025-06-14T14:30:00Z",
  },
  {
    id: "msg-2",
    conversationId: "conv-1",
    senderId: "user-1",
    senderName: "Sarah Chen",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content:
      "Looks great! 🎉 The team reviewed it and approved. Let's schedule the migration kickoff for next week.",
    status: "read",
    attachments: [],
    createdAt: "2025-06-14T16:45:00Z",
  },
  {
    id: "msg-1b",
    conversationId: "conv-1",
    senderId: "user-2",
    senderName: "Marcus Johnson",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    content: "",
    status: "read",
    attachments: [
      {
        id: "att-voice-1",
        name: "migration-notes.webm",
        url: "#",
        size: 184000,
        type: "audio/webm",
        kind: "voice",
        durationMs: 47000,
        waveform: voiceWaveform,
      },
    ],
    createdAt: "2025-06-14T17:10:00Z",
  },
  {
    id: "msg-3",
    conversationId: "conv-1",
    senderId: "user-2",
    senderName: "Marcus Johnson",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    content:
      "Perfect. I'll prepare the migration runbook and share it by Friday. Also, should we include the webhook endpoints in Phase 1?",
    status: "unread",
    attachments: [],
    createdAt: "2025-06-15T09:15:00Z",
  },
  {
    id: "msg-4",
    conversationId: "conv-2",
    senderId: "freelancer-2",
    senderName: "Elena Vasquez",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
    content:
      "Updated the dashboard mockups based on your feedback ✨ The analytics section now has the drill-down views you requested.",
    status: "unread",
    attachments: [
      {
        id: "att-2",
        name: "dashboard-v3.fig",
        url: "#",
        size: 12500000,
        type: "application/figma",
        kind: "file",
      },
      {
        id: "att-2b",
        name: "analytics-preview.png",
        url: "#",
        size: 890000,
        type: "image/png",
        kind: "image",
      },
    ],
    createdAt: "2025-06-15T11:00:00Z",
  },
  {
    id: "msg-4b",
    conversationId: "conv-2",
    senderId: "user-1",
    senderName: "Sarah Chen",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content: "Love the direction! 🔥 Can we explore a darker variant for the sidebar?",
    status: "read",
    attachments: [],
    createdAt: "2025-06-15T11:45:00Z",
  },
  {
    id: "msg-5",
    conversationId: "conv-3",
    senderId: "freelancer-3",
    senderName: "David Okonkwo",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    content:
      "EU cluster is live and passing all health checks ✅ Ready to begin traffic migration whenever you are.",
    status: "read",
    attachments: [],
    createdAt: "2025-06-13T08:00:00Z",
  },
  {
    id: "msg-5b",
    conversationId: "conv-3",
    senderId: "freelancer-3",
    senderName: "David Okonkwo",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    content: "",
    status: "read",
    attachments: [
      {
        id: "att-voice-2",
        name: "cluster-status.webm",
        url: "#",
        size: 96000,
        type: "audio/webm",
        kind: "voice",
        durationMs: 22000,
        waveform: voiceWaveform.slice(0, 12),
      },
    ],
    createdAt: "2025-06-13T08:05:00Z",
  },
  {
    id: "msg-6",
    conversationId: "conv-4",
    senderId: "user-1",
    senderName: "Sarah Chen",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content:
      "Payment for Milestone 2 has been processed 💰 You should see it in your account within 2-3 business days.",
    status: "read",
    attachments: [],
    createdAt: "2025-06-12T10:00:00Z",
  },
  {
    id: "msg-7",
    conversationId: "conv-5",
    senderId: "freelancer-6",
    senderName: "Yuki Tanaka",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yuki",
    content:
      "Pentest report is ready 📋 Found 2 critical items — I've included remediation steps in the attached doc.",
    status: "unread",
    attachments: [
      {
        id: "att-3",
        name: "pentest-report-q2.pdf",
        url: "#",
        size: 4200000,
        type: "application/pdf",
        kind: "file",
      },
    ],
    createdAt: "2025-06-15T08:30:00Z",
  },
  {
    id: "msg-8",
    conversationId: "conv-5",
    senderId: "user-1",
    senderName: "Sarah Chen",
    senderAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content: "Thanks Yuki — forwarding to our security team now.",
    status: "read",
    attachments: [],
    createdAt: "2025-06-15T09:00:00Z",
  },
];

const demoConversations: Conversation[] = [
  {
    id: "conv-1",
    companyId: "company-1",
    participants: [
      {
        id: "user-1",
        name: "Sarah Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        role: "Company",
        presence: "online",
      },
      {
        id: "user-2",
        name: "Marcus Johnson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
        role: "Freelancer",
        presence: "online",
        lastSeenAt: "2025-06-15T09:15:00Z",
      },
    ],
    lastMessage: demoMessages.find((m) => m.id === "msg-3")!,
    unreadCount: 1,
    projectId: "project-2",
    projectName: "API Gateway Migration",
    updatedAt: "2025-06-15T09:15:00Z",
  },
  {
    id: "conv-2",
    companyId: "company-1",
    participants: [
      {
        id: "user-1",
        name: "Sarah Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        role: "Company",
        presence: "online",
      },
      {
        id: "freelancer-2",
        name: "Elena Vasquez",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
        role: "Freelancer",
        presence: "away",
        lastSeenAt: "2025-06-15T11:00:00Z",
      },
    ],
    lastMessage: demoMessages.find((m) => m.id === "msg-4")!,
    unreadCount: 1,
    projectId: "project-1",
    projectName: "Payment Dashboard Redesign",
    updatedAt: "2025-06-15T11:00:00Z",
  },
  {
    id: "conv-3",
    companyId: "company-2",
    participants: [
      {
        id: "company-2",
        name: "Linear Team",
        avatar: "https://api.dicebear.com/7.x/initials/svg?seed=LN&backgroundColor=5e6ad2",
        role: "Company",
        presence: "offline",
        lastSeenAt: "2025-06-13T08:00:00Z",
      },
      {
        id: "freelancer-3",
        name: "David Okonkwo",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
        role: "Freelancer",
        presence: "online",
        lastSeenAt: "2025-06-13T08:05:00Z",
      },
    ],
    lastMessage: demoMessages.find((m) => m.id === "msg-5b")!,
    unreadCount: 0,
    projectId: "project-3",
    projectName: "Kubernetes Infrastructure Overhaul",
    updatedAt: "2025-06-13T08:05:00Z",
  },
  {
    id: "conv-4",
    companyId: "company-3",
    participants: [
      {
        id: "user-1",
        name: "Sarah Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        role: "Company",
        presence: "online",
      },
      {
        id: "freelancer-4",
        name: "Priya Sharma",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
        role: "Freelancer",
        presence: "offline",
        lastSeenAt: "2025-06-12T10:00:00Z",
      },
    ],
    lastMessage: demoMessages[8],
    unreadCount: 0,
    projectId: "project-5",
    projectName: "Data Pipeline Modernization",
    updatedAt: "2025-06-12T10:00:00Z",
  },
  {
    id: "conv-5",
    companyId: "company-4",
    participants: [
      {
        id: "user-1",
        name: "Sarah Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        role: "Company",
        presence: "online",
      },
      {
        id: "freelancer-6",
        name: "Yuki Tanaka",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yuki",
        role: "Freelancer",
        presence: "online",
        lastSeenAt: "2025-06-15T08:30:00Z",
      },
    ],
    lastMessage: demoMessages.find((m) => m.id === "msg-7")!,
    unreadCount: 1,
    projectId: "project-6",
    projectName: "Security Audit & Compliance",
    updatedAt: "2025-06-15T08:30:00Z",
  },
];

const bulkGeneratedMessages = generatedMessages.slice(
  0,
  500 - DEMO_MESSAGE_COUNT
);

export const mockMessages: Message[] = [...demoMessages, ...bulkGeneratedMessages];

export const mockConversations: Conversation[] = [
  ...demoConversations,
  ...generatedConversationsData.slice(DEMO_CONVERSATION_COUNT),
];

export const mockPresence: Record<string, PresenceStatus> = {
  "user-1": "online",
  "user-2": "online",
  "freelancer-2": "away",
  "freelancer-3": "online",
  "freelancer-4": "offline",
  "freelancer-6": "online",
  "company-2": "offline",
};

export const INCOMING_MESSAGE_TEMPLATES = [
  "Sounds good — I'll get on that right away 👍",
  "Quick update: making progress on the latest milestone.",
  "Can we hop on a quick call tomorrow? 📞",
  "Just pushed the latest changes — let me know what you think!",
  "Thanks for the feedback! I'll incorporate those changes today.",
  "Got it ✅ Will follow up with a detailed update by EOD.",
];

export function getMessagesByConversation(conversationId: string): Message[] {
  return mockMessages.filter((m) => m.conversationId === conversationId);
}

export function getOtherParticipant(
  conversation: Conversation,
  currentUserId: string
) {
  return (
    conversation.participants.find((p) => p.id !== currentUserId) ??
    conversation.participants[0]
  );
}
