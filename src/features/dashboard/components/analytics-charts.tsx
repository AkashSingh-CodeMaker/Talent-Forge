"use client";

import { motion } from "framer-motion";
import { AnalyticsBarChart } from "@/components/shared";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";
import type { ChartDataPoint } from "@/types";

export { AnalyticsBarChart };

interface HiringChartSeries {
  label: string;
  data: ChartDataPoint[];
}

const SERIES_COLORS = [
  "bg-[var(--chart-1)]",
  "bg-[var(--chart-2)]",
  "bg-[var(--chart-3)]",
];

interface HiringAnalyticsChartProps {
  series: HiringChartSeries[];
  className?: string;
  height?: number;
}

export function HiringAnalyticsChart({
  series,
  className,
  height = 180,
}: HiringAnalyticsChartProps) {
  const labels = series[0]?.data.map((d) => d.label) ?? [];
  const maxValue = Math.max(
    ...series.flatMap((s) => s.data.map((d) => d.value)),
    1
  );

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-wrap gap-4">
        {series.map((s, idx) => (
          <div key={s.label} className="flex items-center gap-2 text-body-xs">
            <div
              className={cn("h-2.5 w-2.5 rounded-sm", SERIES_COLORS[idx])}
            />
            <span className="text-muted-foreground">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="relative">
        <div
          className="absolute inset-0 flex flex-col justify-between pointer-events-none"
          aria-hidden
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-t border-border-subtle/50" />
          ))}
        </div>
        <div
          className="relative flex items-end gap-3 sm:gap-4"
          style={{ height }}
        >
          {labels.map((label, labelIdx) => (
            <div
              key={label}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div className="flex w-full items-end justify-center gap-1">
                {series.map((s, seriesIdx) => {
                  const point = s.data[labelIdx];
                  return (
                    <motion.div
                      key={`${label}-${s.label}`}
                      className={cn(
                        "flex-1 max-w-3 rounded-t-sm",
                        SERIES_COLORS[seriesIdx]
                      )}
                      initial={{ height: 0 }}
                      animate={{
                        height: `${Math.max((point.value / maxValue) * (height - 32), 4)}px`,
                      }}
                      transition={{
                        delay: labelIdx * 0.05 + seriesIdx * 0.02,
                        duration: 0.4,
                      }}
                      title={`${s.label} — ${label}: ${point.value}`}
                    />
                  );
                })}
              </div>
              <span className="text-caption text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SpendingAnalyticsChart({
  data,
  className,
}: {
  data: ChartDataPoint[];
  className?: string;
}) {
  return (
    <AnalyticsBarChart
      data={data}
      formatValue={(v) => formatCurrency(v)}
      className={className}
    />
  );
}
