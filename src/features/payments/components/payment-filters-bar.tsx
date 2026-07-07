"use client";

import { SearchInput } from "@/components/shared";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PaymentFiltersBarProps {
  search?: string;
  onSearchChange?: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  statusOptions: { value: string; label: string }[];
  method?: string;
  onMethodChange?: (value: string) => void;
  searchPlaceholder?: string;
  showSearch?: boolean;
}

export function PaymentFiltersBar({
  search = "",
  onSearchChange,
  status,
  onStatusChange,
  statusOptions,
  method,
  onMethodChange,
  searchPlaceholder = "Search…",
  showSearch = true,
}: PaymentFiltersBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {showSearch && onSearchChange && (
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder={searchPlaceholder}
          className="flex-1"
        />
      )}
      <Select value={status} onValueChange={onStatusChange}>
        <SelectTrigger className="w-full sm:w-[160px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          {statusOptions.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {onMethodChange && (
        <Select value={method ?? "all"} onValueChange={onMethodChange}>
          <SelectTrigger className="w-full sm:w-[150px]">
            <SelectValue placeholder="Method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All methods</SelectItem>
            <SelectItem value="bank_transfer">Bank transfer</SelectItem>
            <SelectItem value="credit_card">Credit card</SelectItem>
            <SelectItem value="paypal">PayPal</SelectItem>
            <SelectItem value="wire">Wire</SelectItem>
          </SelectContent>
        </Select>
      )}
    </div>
  );
}
