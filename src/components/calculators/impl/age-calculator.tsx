"use client";
// Age calculator: exact age between two dates in years/months/days plus total units.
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
import {
  differenceInDays,
  differenceInHours,
  differenceInMonths,
  differenceInWeeks,
  format,
  intervalToDuration,
  isValid,
  parseISO,
} from "date-fns";

export default function AgeCalculator() {
  const [dob, setDob] = useState("1995-01-01");
  const [at, setAt] = useState(() => format(new Date(), "yyyy-MM-dd"));

  const dobDate = dob ? parseISO(dob) : null;
  const atDate = at ? parseISO(at) : null;
  const valid =
    dobDate !== null &&
    atDate !== null &&
    isValid(dobDate) &&
    isValid(atDate) &&
    atDate.getTime() >= dobDate.getTime();

  const dur = valid ? intervalToDuration({ start: dobDate, end: atDate }) : null;
  const years = dur?.years ?? 0;
  const months = dur?.months ?? 0;
  const days = dur?.days ?? 0;

  const totalMonths = valid ? differenceInMonths(atDate, dobDate) : 0;
  const totalWeeks = valid ? differenceInWeeks(atDate, dobDate) : 0;
  const totalDays = valid ? differenceInDays(atDate, dobDate) : 0;
  const totalHours = valid ? differenceInHours(atDate, dobDate) : 0;

  const heroText = `${years} yr, ${months} mo, ${days} d`;

  return (
    <CalcShell
      inputsTitle="Dates"
      resultsTitle="Age"
      inputs={
        <>
          <Field label="Date of birth" htmlFor="dob">
            <input
              id="dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
            />
          </Field>
          <Field label="Age at date" htmlFor="at">
            <input
              id="at"
              type="date"
              value={at}
              onChange={(e) => setAt(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs"
            />
          </Field>
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Age"
              value={
                <span>
                  {years} <span className="text-lg font-medium">years</span> {months}{" "}
                  <span className="text-lg font-medium">months</span> {days}{" "}
                  <span className="text-lg font-medium">days</span>
                </span>
              }
            />
            <ResultGrid cols={2}>
              <ResultStat label="Total months" value={totalMonths.toLocaleString("en-US")} />
              <ResultStat label="Total weeks" value={totalWeeks.toLocaleString("en-US")} />
              <ResultStat label="Total days" value={totalDays.toLocaleString("en-US")} highlight />
              <ResultStat label="Total hours" value={totalHours.toLocaleString("en-US")} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>The &quot;age at&quot; date must be on or after the date of birth.</ResultPlaceholder>
        )
      }
      resultText={valid ? `Age: ${heroText} (${totalDays.toLocaleString("en-US")} days)` : ""}
      onReset={() => {
        setDob("1995-01-01");
        setAt(format(new Date(), "yyyy-MM-dd"));
      }}
      formula={
        <p>
          The exact age is the calendar difference between two dates broken into{" "}
          <Formula>years, months, days</Formula>, accounting for varying month lengths and leap years.
        </p>
      }
      steps={
        valid && dobDate && atDate ? (
          <Steps
            items={[
              <>From {format(dobDate, "d MMM yyyy")} to {format(atDate, "d MMM yyyy")}</>,
              <>Calendar age = {years} years, {months} months, {days} days</>,
              <>Total days elapsed = {totalDays.toLocaleString("en-US")}</>,
              <>Total hours = {totalDays} × 24 = {totalHours.toLocaleString("en-US")}</>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
