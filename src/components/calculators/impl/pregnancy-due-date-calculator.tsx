"use client";
// Pregnancy due date calculator: Naegele's rule (LMP + 280 days), gestational age & trimester.
import { useState } from "react";
import {
  CalcShell,
  Field,
  ResultHero,
  ResultStat,
  ResultGrid,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import { addDays, differenceInDays, format, isValid, parseISO } from "date-fns";

export default function PregnancyDueDateCalculator() {
  const [lmp, setLmp] = useState(() => format(new Date(), "yyyy-MM-dd"));

  const lmpDate = lmp ? parseISO(lmp) : null;
  const valid = lmpDate !== null && isValid(lmpDate);

  const dueDate = valid ? addDays(lmpDate, 280) : null;
  const today = new Date();
  const daysElapsed = valid ? differenceInDays(today, lmpDate) : 0;
  const gaWeeks = Math.floor(daysElapsed / 7);
  const gaDays = daysElapsed % 7;

  let trimester = "—";
  if (valid && daysElapsed >= 0) {
    if (gaWeeks < 13) trimester = "First trimester";
    else if (gaWeeks < 27) trimester = "Second trimester";
    else trimester = "Third trimester";
  } else if (valid) {
    trimester = "Before conception window";
  }

  const daysUntilDue = dueDate ? differenceInDays(dueDate, today) : 0;

  return (
    <CalcShell
      inputsTitle="Last menstrual period"
      resultsTitle="Your due date"
      inputs={
        <Field label="First day of last menstrual period (LMP)" htmlFor="lmp">
          <input
            id="lmp"
            type="date"
            value={lmp}
            onChange={(e) => setLmp(e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
          />
        </Field>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Estimated due date"
              value={dueDate ? format(dueDate, "EEE, d MMM yyyy") : "—"}
              sub={daysUntilDue >= 0 ? `${daysUntilDue} days to go` : `${Math.abs(daysUntilDue)} days overdue`}
            />
            <ResultGrid cols={2}>
              <ResultStat
                label="Gestational age"
                value={daysElapsed >= 0 ? `${gaWeeks}w ${gaDays}d` : "not yet"}
                highlight
              />
              <ResultStat label="Trimester" value={trimester} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Pick the first day of your last period.</ResultPlaceholder>
        )
      }
      resultText={valid && dueDate ? `Due date: ${format(dueDate, "d MMM yyyy")} · ${gaWeeks}w ${gaDays}d` : ""}
      onReset={() => setLmp(format(new Date(), "yyyy-MM-dd"))}
      formula={
        <p>
          Naegele&apos;s rule: <Formula>due date = LMP + 280 days</Formula> (40 weeks). Gestational
          age is measured from the first day of the last menstrual period.
        </p>
      }
      steps={
        valid && dueDate ? (
          <Steps
            items={[
              <>LMP = {format(lmpDate, "d MMM yyyy")}</>,
              <>Due date = LMP + 280 days = {format(dueDate, "d MMM yyyy")}</>,
              <>Days since LMP = {daysElapsed} → {gaWeeks} weeks {gaDays} days</>,
              <>Current stage: {trimester}</>,
            ]}
          />
        ) : undefined
      }
      note="An estimate — only about 4% of babies arrive on their exact due date. Consult your healthcare provider."
    />
  );
}
