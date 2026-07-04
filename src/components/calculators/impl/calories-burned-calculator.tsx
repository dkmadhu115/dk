"use client";
// Calories burned calculator: energy expenditure from MET values, weight and duration.
import { useState } from "react";
import {
  CalcShell,
  NumberField,
  SelectField,
  ResultHero,
  ResultStat,
  ResultGrid,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import { formatNumber, round } from "@/lib/format";

const activityOptions = [
  { value: "3.5", label: "Walking (MET 3.5)" },
  { value: "9.8", label: "Running (MET 9.8)" },
  { value: "7.5", label: "Cycling (MET 7.5)" },
  { value: "8.0", label: "Swimming (MET 8.0)" },
  { value: "2.5", label: "Yoga (MET 2.5)" },
  { value: "6.0", label: "Weight training (MET 6.0)" },
  { value: "8.0", label: "HIIT (MET 8.0)" },
  { value: "5.0", label: "Dancing (MET 5.0)" },
];

export default function CaloriesBurnedCalculator() {
  const [weight, setWeight] = useState("70");
  const [duration, setDuration] = useState("30");
  const [met, setMet] = useState("3.5");

  const w = parseFloat(weight) || 0;
  const mins = parseFloat(duration) || 0;
  const metVal = parseFloat(met) || 0;
  const valid = w > 0 && mins > 0 && metVal > 0;

  const calories = valid ? ((metVal * 3.5 * w) / 200) * mins : 0;
  const perMinute = valid ? calories / mins : 0;

  return (
    <CalcShell
      inputsTitle="Activity"
      resultsTitle="Calories burned"
      inputs={
        <>
          <SelectField label="Activity" value={met} onChange={setMet} options={activityOptions} />
          <NumberField id="weight" label="Weight" value={weight} onChange={setWeight} min={0} unit="kg" />
          <NumberField id="duration" label="Duration" value={duration} onChange={setDuration} min={0} unit="min" />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Calories burned"
              value={`${formatNumber(calories, { maximumFractionDigits: 0 })} kcal`}
              sub={`over ${mins} min`}
            />
            <ResultGrid cols={2}>
              <ResultStat label="Per minute" value={`${formatNumber(perMinute, { maximumFractionDigits: 1 })} kcal/min`} highlight />
              <ResultStat label="Per hour" value={`${formatNumber(perMinute * 60, { maximumFractionDigits: 0 })} kcal/hr`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Burned ${round(calories, 0)} kcal in ${mins} min` : ""}
      onReset={() => {
        setWeight("");
        setDuration("");
      }}
      formula={
        <p>
          <Formula>kcal = MET × 3.5 × weightKg / 200 × minutes</Formula>. MET is the metabolic
          equivalent of the activity.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>MET × 3.5 × weight = {metVal} × 3.5 × {w} = {formatNumber(metVal * 3.5 * w)}</>,
              <>÷ 200 = {formatNumber((metVal * 3.5 * w) / 200, { maximumFractionDigits: 3 })} kcal/min</>,
              <>× {mins} min = {formatNumber(calories, { maximumFractionDigits: 0 })} kcal</>,
            ]}
          />
        ) : undefined
      }
      note="MET-based estimates vary with intensity, fitness level and technique."
    />
  );
}
