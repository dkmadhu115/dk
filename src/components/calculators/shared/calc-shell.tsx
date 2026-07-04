"use client";

import { type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Icon } from "@/components/icon";
import { CopyButton } from "./copy-button";
import { cn } from "@/lib/utils";

interface CalcShellProps {
  /** Input controls (left / top). */
  inputs: ReactNode;
  /** Results content (right / bottom). Omit for tool-style calculators. */
  results?: ReactNode;
  /** Plain-text summary used by Copy & Share. */
  resultText?: string;
  /** Reset handler — shows a Reset button when provided. */
  onReset?: () => void;
  /** Formula & explanation content. */
  formula?: ReactNode;
  /** Step-by-step breakdown content. */
  steps?: ReactNode;
  /** Optional full-width chart rendered below the grid. */
  chart?: ReactNode;
  /** Optional disclaimer / note. */
  note?: ReactNode;
  /** "split" = inputs | results columns; "stack" = single column. */
  layout?: "split" | "stack";
  className?: string;
  inputsTitle?: string;
  resultsTitle?: string;
}

/**
 * Shared shell that gives every calculator a consistent premium layout:
 * responsive input/result cards, a copy/share/reset toolbar, an optional
 * chart, and collapsible formula + step-by-step sections.
 */
export function CalcShell({
  inputs,
  results,
  resultText,
  onReset,
  formula,
  steps,
  chart,
  note,
  layout = "split",
  className,
  inputsTitle = "Inputs",
  resultsTitle = "Results",
}: CalcShellProps) {
  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const shareText = resultText ? `${resultText}\n\n${url}` : url;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, text: resultText, url });
        return;
      } catch {
        /* user cancelled — fall through to clipboard */
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      toast.success("Link & results copied to clipboard");
    } catch {
      toast.error("Couldn't share");
    }
  }

  const toolbar = (
    <div className="flex flex-wrap items-center gap-2">
      {resultText && <CopyButton value={resultText} label="Copy" />}
      <Button type="button" variant="outline" size="sm" onClick={handleShare} className="gap-1.5">
        <Icon name="Share2" className="size-4" />
        Share
      </Button>
      {onReset && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="gap-1.5 text-muted-foreground"
        >
          <Icon name="RotateCcw" className="size-4" />
          Reset
        </Button>
      )}
    </div>
  );

  return (
    <div className={cn("space-y-6", className)}>
      <div
        className={cn(
          "grid gap-5",
          layout === "split" && results ? "lg:grid-cols-2" : "grid-cols-1",
        )}
      >
        {/* Inputs */}
        <Card className="glass border-border/60">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">{inputsTitle}</CardTitle>
            {!results && toolbar}
          </CardHeader>
          <CardContent className="space-y-5">{inputs}</CardContent>
        </Card>

        {/* Results */}
        {results && (
          <Card className="glass border-border/60 lg:sticky lg:top-24 lg:self-start">
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">{resultsTitle}</CardTitle>
              {toolbar}
            </CardHeader>
            <CardContent className="space-y-4">{results}</CardContent>
          </Card>
        )}
      </div>

      {chart && (
        <Card className="glass border-border/60">
          <CardContent className="pt-6">{chart}</CardContent>
        </Card>
      )}

      {(formula || steps) && (
        <Accordion
          defaultValue={["formula"]}
          className="rounded-xl border bg-card/40 px-4"
        >
          {formula && (
            <AccordionItem value="formula" className="border-b-0 last:border-b-0">
              <AccordionTrigger className="text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <Icon name="FunctionSquare" className="size-4 text-primary" />
                  Formula & Explanation
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {formula}
              </AccordionContent>
            </AccordionItem>
          )}
          {steps && (
            <AccordionItem value="steps" className="border-b-0">
              <AccordionTrigger className="text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <Icon name="LineChart" className="size-4 text-primary" />
                  Step-by-step Calculation
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {steps}
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      )}

      {note && (
        <p className="text-xs leading-relaxed text-muted-foreground">{note}</p>
      )}
    </div>
  );
}
