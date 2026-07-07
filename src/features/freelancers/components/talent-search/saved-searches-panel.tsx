"use client";

import { Bookmark, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSavedSearchesStore } from "@/stores/saved-searches-store";
import type { TalentSearchFiltersState } from "./talent-search-filters";
import { useState } from "react";

interface SavedSearchesPanelProps {
  currentFilters: TalentSearchFiltersState;
  onApply: (filters: TalentSearchFiltersState) => void;
}

export function SavedSearchesPanel({
  currentFilters,
  onApply,
}: SavedSearchesPanelProps) {
  const { searches, addSearch, removeSearch } = useSavedSearchesStore();
  const [saveName, setSaveName] = useState("");
  const [showSave, setShowSave] = useState(false);

  const handleSave = () => {
    if (!saveName.trim()) return;
    addSearch(saveName.trim(), currentFilters);
    setSaveName("");
    setShowSave(false);
  };

  return (
    <div className="glass-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
        <div className="flex items-center gap-2">
          <Bookmark className="h-4 w-4 text-brand-purple-400" />
          <span className="text-heading-sm">Saved Searches</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowSave(!showSave)}
        >
          Save current
        </Button>
      </div>

      {showSave && (
        <div className="flex gap-2 border-b border-border-subtle p-3">
          <Input
            placeholder="Search name..."
            value={saveName}
            onChange={(e) => setSaveName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
          <Button size="sm" onClick={handleSave}>
            Save
          </Button>
        </div>
      )}

      <ScrollArea className="max-h-48">
        <div className="p-2">
          {searches.length === 0 ? (
            <p className="p-3 text-body-sm text-muted-foreground">
              No saved searches yet
            </p>
          ) : (
            searches.map((search) => (
              <div
                key={search.id}
                className="group flex items-center justify-between rounded-lg px-3 py-2 hover:bg-muted/50"
              >
                <button
                  type="button"
                  className="min-w-0 flex-1 text-left"
                  onClick={() =>
                    onApply({
                      ...currentFilters,
                      ...search.filters,
                      skills: search.filters.skills ?? [],
                    })
                  }
                >
                  <p className="truncate text-body-sm font-medium">
                    {search.name}
                  </p>
                  <p className="truncate text-caption text-muted-foreground">
                    {[
                      search.filters.skills?.length
                        ? `${search.filters.skills.length} skills`
                        : null,
                      search.filters.location,
                      search.filters.availability,
                    ]
                      .filter(Boolean)
                      .join(" · ") || "All freelancers"}
                  </p>
                </button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100"
                  onClick={() => removeSearch(search.id)}
                >
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
