"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ChartDataPoint } from "@/types";

interface AnalyticsBarChartProps {
  data: ChartDataPoint[];
  formatValue?: (value: number) => string;
  className?: string;
  barClassName?: string;
  height?: number;
  /** Accessible label for the chart region */
  ariaLabel?: string;
}

export function AnalyticsBarChart({
  data,
  formatValue = (v) => v.toLocaleString(),
  className,
  barClassName,
  height = 180,
  ariaLabel = "Bar chart",
}: AnalyticsBarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <div
      className={cn("relative", className)}
      role="img"
      aria-label={ariaLabel}
    >
      <div
        className="absolute inset-0 flex flex-col justify-between pointer-events-none"
        aria-hidden
      >
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="border-t border-border-subtle/50" />
        ))}
      </div>
      <div
        className="relative flex items-end gap-2 sm:gap-3"
        style={{ height }}
      >
        {data.map((point, i) => (
          <motion.div
            key={point.label}
            className="flex flex-1 flex-col items-center gap-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
          >
            <span className="text-caption font-medium text-muted-foreground">
              {formatValue(point.value)}
            </span>
            <div
              className={cn(
                "w-full rounded-t-md bg-brand-gradient transition-all hover:opacity-90",
                barClassName
              )}
              style={{
                height: `${Math.max((point.value / maxValue) * (height - 40), 4)}px`,
              }}
              title={`${point.label}: ${formatValue(point.value)}`}
              role="presentation"
            />
            <span className="text-caption text-muted-foreground">
              {point.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
