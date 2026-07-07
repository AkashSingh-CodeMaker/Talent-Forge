"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";
import type { TransactionBreakdown } from "@/types";

interface TransactionBreakdownChartProps {
  data: TransactionBreakdown[];
  className?: string;
}

export function TransactionBreakdownChart({
  data,
  className,
}: TransactionBreakdownChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex h-4 overflow-hidden rounded-full bg-muted">
        {data.map((segment, i) => (
          <motion.div
            key={segment.label}
            initial={{ width: 0 }}
            animate={{ width: `${(segment.value / total) * 100}%` }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="h-full first:rounded-l-full last:rounded-r-full"
            style={{ backgroundColor: segment.color }}
            title={`${segment.label}: ${formatCurrency(segment.value)}`}
          />
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {data.map((segment) => (
          <div
            key={segment.label}
            className="flex items-center justify-between gap-2 text-body-xs"
          >
            <div className="flex items-center gap-2">
              <div
                className="h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: segment.color }}
              />
              <span className="text-muted-foreground">{segment.label}</span>
            </div>
            <span className="font-medium">{formatCurrency(segment.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
