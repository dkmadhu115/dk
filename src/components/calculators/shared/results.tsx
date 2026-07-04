"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A prominent primary result (big number). */
export function ResultHero({
  label,
  value,
  sub,
  className,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-5 ring-1 ring-primary/15",
        className,
      )}
    >
      <div className="text-sm font-medium text-muted-foreground">{label}</div>
      <div className="mt-1 text-3xl font-bold tracking-tight text-gradient sm:text-4xl">
        {value}
      </div>
      {sub && <div className="mt-1 text-sm text-muted-foreground">{sub}</div>}
    </div>
  );
}

/** A single labelled stat row. */
export function ResultStat({
  label,
  value,
  highlight,
  className,
}: {
  label: string;
  value: ReactNode;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-lg border bg-card/50 px-4 py-3",
        highlight && "border-primary/30 bg-primary/5",
        className,
      )}
    >
      <span className="text-sm text-muted-foreground">{label}</span>
      <span
        className={cn(
          "text-right font-semibold tabular-nums",
          highlight && "text-primary",
        )}
      >
        {value}
      </span>
    </div>
  );
}

/** Grid container for stat rows. */
export function ResultGrid({
  children,
  cols = 1,
  className,
}: {
  children: ReactNode;
  cols?: 1 | 2;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-2.5",
        cols === 2 ? "sm:grid-cols-2" : "grid-cols-1",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Empty-state shown before valid inputs are provided. */
export function ResultPlaceholder({ children }: { children?: ReactNode }) {
  return (
    <div className="flex h-full min-h-32 flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
      {children ?? "Enter values to see your results."}
    </div>
  );
}
