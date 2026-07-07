"use client";

import { SearchInput } from "@/components/shared";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterConfig {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  width?: string;
}

interface AdminModuleShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export function AdminModuleShell({
  title,
  description,
  children,
  actions,
}: AdminModuleShellProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-heading-lg font-bold">{title}</h1>
          <p className="text-body-sm text-muted-foreground">{description}</p>
        </div>
        {actions}
      </div>
      {children}
    </div>
  );
}

interface AdminFiltersProps {
  search?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  filters: FilterConfig[];
}

export function AdminFilters({
  search,
  onSearchChange,
  searchPlaceholder = "Search…",
  filters,
}: AdminFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {onSearchChange && (
        <SearchInput
          value={search ?? ""}
          onChange={onSearchChange}
          placeholder={searchPlaceholder}
          className="flex-1"
        />
      )}
      {filters.map((filter, i) => (
        <Select key={i} value={filter.value} onValueChange={filter.onChange}>
          <SelectTrigger className={filter.width ?? "w-full sm:w-[160px]"}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {filter.options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
    </div>
  );
}
