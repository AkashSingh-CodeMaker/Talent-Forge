"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  FREELANCER_LEVELS,
  TALENT_SEARCH_LOCATIONS,
  VERIFICATION_LEVELS,
} from "@/lib/constants";
import type { FreelancerFilters } from "@/types";

export interface TalentSearchFiltersState extends FreelancerFilters {
  skills: string[];
}

export const defaultFilters: TalentSearchFiltersState = {
  query: "",
  skills: [],
  location: "all",
  minRate: undefined,
  maxRate: undefined,
  minExperience: undefined,
  maxExperience: undefined,
  availability: undefined,
  verificationLevel: undefined,
  level: undefined,
  sortBy: "relevance",
};

interface TalentSearchFiltersProps {
  filters: TalentSearchFiltersState;
  onChange: (filters: TalentSearchFiltersState) => void;
  onReset: () => void;
  skillOptions: string[];
  activeFilterCount: number;
  className?: string;
}

export function TalentSearchFilters({
  filters,
  onChange,
  onReset,
  skillOptions,
  activeFilterCount,
  className,
}: TalentSearchFiltersProps) {
  const toggleSkill = (skill: string) => {
    const skills = filters.skills.includes(skill)
      ? filters.skills.filter((s) => s !== skill)
      : [...filters.skills, skill];
    onChange({ ...filters, skills });
  };

  const update = (patch: Partial<TalentSearchFiltersState>) => {
    onChange({ ...filters, ...patch });
  };

  return (
    <div className={cn("glass-card overflow-hidden", className)}>
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-brand-purple-400" />
          <span className="text-heading-sm">Filters</span>
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="h-5 min-w-5 rounded-full px-1.5">
              {activeFilterCount}
            </Badge>
          )}
        </div>
        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={onReset}>
            Clear all
          </Button>
        )}
      </div>

      <ScrollArea className="max-h-[calc(100vh-16rem)]">
        <div className="space-y-5 p-4">
          {/* Skills */}
          <div>
            <Label className="text-label text-muted-foreground">Skills</Label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skillOptions.slice(0, 24).map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-caption transition-fast",
                    filters.skills.includes(skill)
                      ? "border-brand-purple-500/50 bg-brand-subtle text-foreground"
                      : "border-border-subtle text-muted-foreground hover:border-border-strong"
                  )}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Location */}
          <div className="space-y-2">
            <Label className="text-label text-muted-foreground">Location</Label>
            <Select
              value={filters.location ?? "all"}
              onValueChange={(v) =>
                update({ location: v === "all" ? undefined : v })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Any location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any location</SelectItem>
                {TALENT_SEARCH_LOCATIONS.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Hourly Rate */}
          <div className="space-y-2">
            <Label className="text-label text-muted-foreground">
              Hourly Rate ($)
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                type="number"
                placeholder="Min"
                value={filters.minRate ?? ""}
                onChange={(e) =>
                  update({
                    minRate: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
              />
              <Input
                type="number"
                placeholder="Max"
                value={filters.maxRate ?? ""}
                onChange={(e) =>
                  update({
                    maxRate: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
              />
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-2">
            <Label className="text-label text-muted-foreground">
              Experience (years)
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                type="number"
                placeholder="Min"
                value={filters.minExperience ?? ""}
                onChange={(e) =>
                  update({
                    minExperience: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
              />
              <Input
                type="number"
                placeholder="Max"
                value={filters.maxExperience ?? ""}
                onChange={(e) =>
                  update({
                    maxExperience: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
              />
            </div>
          </div>

          {/* Availability */}
          <div className="space-y-2">
            <Label className="text-label text-muted-foreground">
              Availability
            </Label>
            <Select
              value={filters.availability ?? "all"}
              onValueChange={(v) =>
                update({
                  availability:
                    v === "all"
                      ? undefined
                      : (v as "available" | "limited" | "unavailable"),
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Any availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any availability</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="limited">Limited</SelectItem>
                <SelectItem value="unavailable">Unavailable</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Verification Level */}
          <div className="space-y-2">
            <Label className="text-label text-muted-foreground">
              Verification Level
            </Label>
            <Select
              value={filters.verificationLevel ?? "all"}
              onValueChange={(v) =>
                update({
                  verificationLevel:
                    v === "all"
                      ? undefined
                      : (v as typeof VERIFICATION_LEVELS[number]),
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Any level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any level</SelectItem>
                {VERIFICATION_LEVELS.map((level) => (
                  <SelectItem key={level} value={level} className="capitalize">
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Experience Level */}
          <div className="space-y-2">
            <Label className="text-label text-muted-foreground">
              Seniority Level
            </Label>
            <Select
              value={filters.level ?? "all"}
              onValueChange={(v) =>
                update({
                  level:
                    v === "all"
                      ? undefined
                      : (v as typeof FREELANCER_LEVELS[number]),
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Any level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any level</SelectItem>
                {FREELANCER_LEVELS.map((level) => (
                  <SelectItem key={level} value={level} className="capitalize">
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

export function ActiveFilterTags({
  filters,
  onChange,
}: {
  filters: TalentSearchFiltersState;
  onChange: (filters: TalentSearchFiltersState) => void;
}) {
  const tags: { label: string; clear: () => void }[] = [];

  filters.skills.forEach((skill) =>
    tags.push({
      label: skill,
      clear: () =>
        onChange({
          ...filters,
          skills: filters.skills.filter((s) => s !== skill),
        }),
    })
  );
  if (filters.location)
    tags.push({
      label: filters.location,
      clear: () => onChange({ ...filters, location: undefined }),
    });
  if (filters.availability)
    tags.push({
      label: filters.availability,
      clear: () => onChange({ ...filters, availability: undefined }),
    });
  if (filters.verificationLevel)
    tags.push({
      label: filters.verificationLevel,
      clear: () => onChange({ ...filters, verificationLevel: undefined }),
    });
  if (filters.minRate)
    tags.push({
      label: `$${filters.minRate}+/hr`,
      clear: () => onChange({ ...filters, minRate: undefined }),
    });
  if (filters.maxRate)
    tags.push({
      label: `≤ $${filters.maxRate}/hr`,
      clear: () => onChange({ ...filters, maxRate: undefined }),
    });

  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Badge
          key={tag.label}
          variant="secondary"
          className="gap-1 capitalize"
        >
          {tag.label}
          <button type="button" onClick={tag.clear} aria-label={`Remove ${tag.label}`}>
            <X className="h-3 w-3" />
          </button>
        </Badge>
      ))}
    </div>
  );
}
