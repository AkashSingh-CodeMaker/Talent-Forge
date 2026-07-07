"use client";

import { FileText, Image as ImageIcon, X } from "lucide-react";
import { formatFileSize } from "@/lib/format";
import type { MessageAttachment } from "@/types";
import { VoiceNotePlayer } from "./voice-note-player";
import { cn } from "@/lib/utils";

interface MessageAttachmentsProps {
  attachments: MessageAttachment[];
  isOwn?: boolean;
}

export function MessageAttachments({ attachments, isOwn }: MessageAttachmentsProps) {
  if (attachments.length === 0) return null;

  const voiceNotes = attachments.filter((a) => a.kind === "voice");
  const images = attachments.filter((a) => a.kind === "image");
  const files = attachments.filter((a) => a.kind === "file" || !a.kind);

  return (
    <div className="mt-2 space-y-2">
      {voiceNotes.map((att) => (
        <VoiceNotePlayer key={att.id} attachment={att} isOwn={isOwn} />
      ))}

      {images.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {images.map((att) => (
            <div
              key={att.id}
              className="relative overflow-hidden rounded-lg border border-border-subtle"
            >
              {att.url.startsWith("blob:") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={att.url}
                  alt={att.name}
                  className="max-h-48 max-w-[240px] object-cover"
                />
              ) : (
                <div className="flex h-32 w-48 items-center justify-center bg-muted">
                  <ImageIcon className="h-8 w-8 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {files.map((att) => (
        <a
          key={att.id}
          href={att.url}
          className={cn(
            "flex items-center gap-3 rounded-lg border px-3 py-2 transition-colors hover:bg-muted/50",
            isOwn
              ? "border-primary-foreground/20 bg-primary-foreground/5"
              : "border-border-subtle bg-background/50"
          )}
        >
          <FileText className="h-4 w-4 shrink-0 opacity-70" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-body-xs font-medium">{att.name}</p>
            <p className="text-caption opacity-70">{formatFileSize(att.size)}</p>
          </div>
        </a>
      ))}
    </div>
  );
}

interface PendingAttachmentProps {
  attachment: MessageAttachment;
  onRemove: () => void;
}

export function PendingAttachment({ attachment, onRemove }: PendingAttachmentProps) {
  return (
    <div className="relative flex items-center gap-2 rounded-lg border border-border-subtle bg-muted/30 px-3 py-2">
      {attachment.kind === "voice" ? (
        <VoiceNotePlayer attachment={attachment} />
      ) : (
        <>
          <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span className="max-w-[120px] truncate text-body-xs">{attachment.name}</span>
        </>
      )}
      <button
        type="button"
        onClick={onRemove}
        className="ml-1 rounded-full p-0.5 hover:bg-muted"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
