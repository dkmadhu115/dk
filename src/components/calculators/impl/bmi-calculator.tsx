"use client";
// BMI calculator: body mass index from weight & height, with category and healthy weight range.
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

const unitOptions = [
  { value: "metric", label: "Metric (kg, cm)" },
  { value: "imperial", label: "Imperial (lb, in)" },
];

function category(bmi: number): { label: string; color: string } {
  if (bmi < 18.5) return { label: "Underweight", color: "text-sky-500" };
  if (bmi < 25) return { label: "Normal", color: "text-emerald-500" };
  if (bmi < 30) return { label: "Overweight", color: "text-amber-500" };
  return { label: "Obese", color: "text-red-500" };
}

export default function BmiCalculator() {
  const [unit, setUnit] = useState("metric");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");

  const w = parseFloat(weight) || 0;
  const h = parseFloat(height) || 0;
  const valid = w > 0 && h > 0;

  const metric = unit === "metric";
  const bmi = valid
    ? metric
      ? w / Math.pow(h / 100, 2)
      : (703 * w) / Math.pow(h, 2)
    : 0;

  const cat = category(bmi);

  // Healthy weight range for the given height (BMI 18.5–24.9).
  const heightM = metric ? h / 100 : h * 0.0254;
  const lowKg = 18.5 * heightM * heightM;
  const highKg = 24.9 * heightM * heightM;
  const rangeLow = metric ? lowKg : lowKg / 0.453592;
  const rangeHigh = metric ? highKg : highKg / 0.453592;
  const wUnit = metric ? "kg" : "lb";

  return (
    <CalcShell
      inputsTitle="Your measurements"
      resultsTitle="Your BMI"
      inputs={
        <>
          <SelectField label="Unit system" value={unit} onChange={setUnit} options={unitOptions} />
          <NumberField
            id="weight"
            label="Weight"
            value={weight}
            onChange={setWeight}
            min={0}
            unit={metric ? "kg" : "lb"}
          />
          <NumberField
            id="height"
            label="Height"
            value={height}
            onChange={setHeight}
            min={0}
            unit={metric ? "cm" : "in"}
          />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Body Mass Index"
              value={formatNumber(bmi, { maximumFractionDigits: 1 })}
              sub={
                <span className={`font-semibold ${cat.color}`}>{cat.label}</span>
              }
            />
            <ResultGrid cols={2}>
              <ResultStat label="Category" value={cat.label} highlight />
              <ResultStat
                label="Healthy range"
                value={`${formatNumber(rangeLow, { maximumFractionDigits: 1 })}–${formatNumber(rangeHigh, { maximumFractionDigits: 1 })} ${wUnit}`}
              />
            </ResultGrid>
            <p className="text-xs text-muted-foreground">
              Categories:{" "}
              <span className="text-sky-500">Underweight &lt;18.5</span> ·{" "}
              <span className="text-emerald-500">Normal 18.5–24.9</span> ·{" "}
              <span className="text-amber-500">Overweight 25–29.9</span> ·{" "}
              <span className="text-red-500">Obese ≥30</span>
            </p>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `BMI: ${round(bmi, 1)} (${cat.label})` : ""}
      onReset={() => {
        setWeight("");
        setHeight("");
      }}
      formula={
        <p>
          Metric: <Formula>BMI = kg / m²</Formula>. Imperial:{" "}
          <Formula>BMI = 703 × lb / in²</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              metric ? (
                <>Height in metres = {h} / 100 = {formatNumber(h / 100, { maximumFractionDigits: 2 })} m</>
              ) : (
                <>Height² = {h}² = {formatNumber(h * h)} in²</>
              ),
              metric ? (
                <>BMI = {w} / {formatNumber((h / 100) * (h / 100), { maximumFractionDigits: 3 })} = {formatNumber(bmi, { maximumFractionDigits: 1 })}</>
              ) : (
                <>BMI = 703 × {w} / {formatNumber(h * h)} = {formatNumber(bmi, { maximumFractionDigits: 1 })}</>
              ),
              <>Category: {cat.label}</>,
            ]}
          />
        ) : undefined
      }
      note="BMI is a screening tool and does not account for muscle mass, bone density, or body composition."
    />
  );
}
