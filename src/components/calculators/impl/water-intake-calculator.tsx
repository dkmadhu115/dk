"use client";
// Water intake calculator: daily hydration from body weight, exercise and climate.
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

const climateOptions = [
  { value: "1.0", label: "Normal" },
  { value: "1.15", label: "Hot / humid" },
];

export default function WaterIntakeCalculator() {
  const [weight, setWeight] = useState("70");
  const [exercise, setExercise] = useState("30");
  const [climate, setClimate] = useState("1.0");

  const w = parseFloat(weight) || 0;
  const ex = parseFloat(exercise) || 0;
  const climateFactor = parseFloat(climate) || 1;
  const valid = w > 0;

  const base = w * 35; // ml
  const bonus = (ex / 30) * 350; // ml
  const totalMl = valid ? (base + bonus) * climateFactor : 0;
  const litres = totalMl / 1000;
  const glasses = totalMl / 250;

  return (
    <CalcShell
      inputsTitle="Your details"
      resultsTitle="Daily water intake"
      inputs={
        <>
          <NumberField id="weight" label="Weight" value={weight} onChange={setWeight} min={0} unit="kg" />
          <NumberField id="exercise" label="Exercise per day" value={exercise} onChange={setExercise} min={0} unit="min" />
          <SelectField label="Climate" value={climate} onChange={setClimate} options={climateOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Recommended intake"
              value={`${formatNumber(litres, { maximumFractionDigits: 2 })} L/day`}
              sub={`${formatNumber(totalMl, { maximumFractionDigits: 0 })} ml`}
            />
            <ResultGrid cols={2}>
              <ResultStat label="Glasses (250 ml)" value={formatNumber(glasses, { maximumFractionDigits: 1 })} highlight />
              <ResultStat label="Millilitres" value={`${formatNumber(totalMl, { maximumFractionDigits: 0 })} ml`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Drink ~${round(litres, 2)} L/day (${round(glasses, 1)} glasses)` : ""}
      onReset={() => {
        setWeight("");
        setExercise("");
      }}
      formula={
        <p>
          <Formula>base = weightKg × 35 ml</Formula>, plus{" "}
          <Formula>(minutes / 30) × 350 ml</Formula> for exercise, scaled by a climate factor.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Base = {w} × 35 = {formatNumber(base, { maximumFractionDigits: 0 })} ml</>,
              <>Exercise bonus = ({ex} / 30) × 350 = {formatNumber(bonus, { maximumFractionDigits: 0 })} ml</>,
              <>Total = ({formatNumber(base, { maximumFractionDigits: 0 })} + {formatNumber(bonus, { maximumFractionDigits: 0 })}) × {climateFactor} = {formatNumber(totalMl, { maximumFractionDigits: 0 })} ml</>,
              <>= {formatNumber(litres, { maximumFractionDigits: 2 })} L ≈ {formatNumber(glasses, { maximumFractionDigits: 1 })} glasses</>,
            ]}
          />
        ) : undefined
      }
      note="A general guideline. Individual needs vary with health, pregnancy and medication — listen to your thirst."
    />
  );
}
