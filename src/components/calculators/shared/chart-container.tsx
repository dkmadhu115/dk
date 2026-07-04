"use client";

import { type ReactNode } from "react";
import { ResponsiveContainer } from "recharts";

/**
 * Consistent responsive wrapper for Recharts. The child must be a single
 * Recharts chart element (BarChart, PieChart, LineChart, …).
 */
export function ChartContainer({
  children,
  height = 288,
  title,
}: {
  /** A single Recharts chart element. */
  children: ReactNode;
  height?: number;
  title?: string;
}) {
  return (
    <div className="w-full">
      {title && (
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">{title}</h3>
      )}
      <div style={{ width: "100%", height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children as React.ReactElement}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/** The 5 theme chart colors as CSS vars, for use in Recharts fills/strokes. */
export const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];
