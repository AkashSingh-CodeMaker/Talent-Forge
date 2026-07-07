"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Smile } from "lucide-react";

const EMOJI_GROUPS = [
  ["😀", "😂", "🥰", "😎", "🤔", "👍", "👏", "🙌", "🔥", "✨"],
  ["💯", "✅", "❤️", "🎉", "🚀", "💡", "📎", "📞", "💰", "⭐"],
  ["👋", "🙏", "💪", "🤝", "👀", "😅", "🎯", "📋", "⚡", "🛠️"],
];

interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
}

export function EmojiPicker({ onSelect }: EmojiPickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground"
        >
          <Smile className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" side="top" className="w-auto p-2">
        <div className="space-y-1">
          {EMOJI_GROUPS.map((group, gi) => (
            <div key={gi} className="flex gap-0.5">
              {group.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => onSelect(emoji)}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-lg transition-colors hover:bg-muted"
                >
                  {emoji}
                </button>
              ))}
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
