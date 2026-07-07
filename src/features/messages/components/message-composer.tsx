"use client";

import { useCallback, useRef, useState } from "react";
import { Mic, Paperclip, Send, Square } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { messagesApi } from "@/mock-api";
import type { MessageAttachment } from "@/types";
import { cn } from "@/lib/utils";
import { EmojiPicker } from "./emoji-picker";
import { PendingAttachment } from "./message-attachments";

interface MessageComposerProps {
  onSend: (content: string, attachments: MessageAttachment[]) => void;
  disabled?: boolean;
  isSending?: boolean;
}

function generateWaveform(length = 20): number[] {
  return Array.from({ length }, () => 0.2 + Math.random() * 0.7);
}

export function MessageComposer({
  onSend,
  disabled,
  isSending,
}: MessageComposerProps) {
  const [content, setContent] = useState("");
  const [attachments, setAttachments] = useState<MessageAttachment[]>([]);
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recordIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleSend = () => {
    const trimmed = content.trim();
    if (!trimmed && attachments.length === 0) {
      toast.error("Type a message or add an attachment");
      return;
    }
    onSend(trimmed, attachments);
    setContent("");
    setAttachments([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEmoji = (emoji: string) => {
    setContent((prev) => prev + emoji);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const newAttachments = files.map((f) => messagesApi.createMockAttachment(f));
    setAttachments((prev) => [...prev, ...newAttachments]);
    e.target.value = "";
  };

  const startRecording = useCallback(() => {
    setRecording(true);
    setRecordSeconds(0);
    recordIntervalRef.current = setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
  }, []);

  const stopRecording = useCallback(() => {
    if (recordIntervalRef.current) {
      clearInterval(recordIntervalRef.current);
      recordIntervalRef.current = null;
    }
    const durationMs = Math.max(recordSeconds, 1) * 1000;
    const voice = messagesApi.createMockVoiceAttachment(
      durationMs,
      generateWaveform()
    );
    setAttachments((prev) => [...prev, voice]);
    setRecording(false);
    setRecordSeconds(0);
    toast.success("Voice note recorded");
  }, [recordSeconds]);

  return (
    <div className="border-t border-border-subtle bg-surface/50 p-3">
      {attachments.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {attachments.map((att) => (
            <PendingAttachment
              key={att.id}
              attachment={att}
              onRemove={() =>
                setAttachments((prev) => prev.filter((a) => a.id !== att.id))
              }
            />
          ))}
        </div>
      )}

      {recording && (
        <div className="mb-2 flex items-center gap-3 rounded-lg bg-destructive/10 px-3 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-destructive" />
          <span className="text-body-xs text-destructive">
            Recording… {recordSeconds}s
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="ml-auto h-7 text-destructive"
            onClick={stopRecording}
          >
            <Square className="mr-1 h-3 w-3 fill-current" />
            Stop
          </Button>
        </div>
      )}

      <div className="flex items-end gap-1">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />

        <EmojiPicker onSelect={handleEmoji} />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || recording}
        >
          <Paperclip className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn(
            "h-9 w-9 shrink-0",
            recording
              ? "text-destructive"
              : "text-muted-foreground hover:text-foreground"
          )}
          onClick={recording ? stopRecording : startRecording}
          disabled={disabled || isSending}
        >
          <Mic className="h-4 w-4" />
        </Button>

        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message…"
          disabled={disabled || recording}
          className="min-h-[40px] max-h-32 flex-1 resize-none rounded-xl border-border-subtle bg-background/50 py-2.5"
          rows={1}
        />

        <Button
          type="button"
          size="icon"
          className="h-9 w-9 shrink-0 rounded-xl"
          onClick={handleSend}
          disabled={disabled || isSending || recording}
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
