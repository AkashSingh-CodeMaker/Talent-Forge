"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDuration } from "@/lib/format";
import type { MessageAttachment } from "@/types";
import { cn } from "@/lib/utils";

interface VoiceNotePlayerProps {
  attachment: MessageAttachment;
  isOwn?: boolean;
}

export function VoiceNotePlayer({ attachment, isOwn }: VoiceNotePlayerProps) {
  const [playing, setPlaying] = useState(false);
  const durationMs = attachment.durationMs ?? 0;
  const waveform = attachment.waveform ?? [];

  return (
    <div
      className={cn(
        "flex min-w-[200px] items-center gap-3 rounded-xl px-3 py-2",
        isOwn ? "bg-primary-foreground/10" : "bg-background/50"
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn(
          "h-8 w-8 shrink-0 rounded-full",
          isOwn
            ? "bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground"
            : "bg-muted hover:bg-muted/80"
        )}
        onClick={() => setPlaying((p) => !p)}
      >
        {playing ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Play className="h-3.5 w-3.5 ml-0.5" />
        )}
      </Button>

      <div className="flex flex-1 flex-col gap-1">
        <div className="flex h-6 items-end gap-0.5">
          {waveform.map((amp, i) => (
            <div
              key={i}
              className={cn(
                "w-1 rounded-full transition-all",
                isOwn ? "bg-primary-foreground/70" : "bg-foreground/50",
                playing && "animate-pulse"
              )}
              style={{ height: `${Math.max(4, amp * 24)}px` }}
            />
          ))}
        </div>
        <span
          className={cn(
            "text-caption",
            isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
          )}
        >
          {formatDuration(durationMs)}
        </span>
      </div>
    </div>
  );
}
