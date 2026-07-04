"use client";
// Body fat calculator: US Navy circumference method, with fat/lean mass if weight provided.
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

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

function category(gender: string, bf: number): string {
  if (gender === "male") {
    if (bf < 6) return "Essential";
    if (bf < 14) return "Athletic";
    if (bf < 18) return "Fitness";
    if (bf < 25) return "Average";
    return "Obese";
  }
  if (bf < 14) return "Essential";
  if (bf < 21) return "Athletic";
  if (bf < 25) return "Fitness";
  if (bf < 32) return "Average";
  return "Obese";
}

export default function BodyFatCalculator() {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("178");
  const [neck, setNeck] = useState("38");
  const [waist, setWaist] = useState("85");
  const [hip, setHip] = useState("95");
  const [weight, setWeight] = useState("");

  const female = gender === "female";
  const h = parseFloat(height) || 0;
  const n = parseFloat(neck) || 0;
  const wa = parseFloat(waist) || 0;
  const hp = parseFloat(hip) || 0;
  const wt = parseFloat(weight) || 0;

  const valid =
    h > 0 && n > 0 && wa > 0 && (female ? hp > 0 : true) && (female ? wa + hp - n > 0 : wa - n > 0);

  const bf = valid
    ? female
      ? 495 / (1.29579 - 0.35004 * Math.log10(wa + hp - n) + 0.221 * Math.log10(h)) - 450
      : 495 / (1.0324 - 0.19077 * Math.log10(wa - n) + 0.15456 * Math.log10(h)) - 450
    : 0;

  const cat = valid ? category(gender, bf) : "";
  const fatMass = wt > 0 ? (bf / 100) * wt : 0;
  const leanMass = wt > 0 ? wt - fatMass : 0;

  return (
    <CalcShell
      inputsTitle="Measurements"
      resultsTitle="Body composition"
      inputs={
        <>
          <SelectField label="Gender" value={gender} onChange={setGender} options={genderOptions} />
          <NumberField id="height" label="Height" value={height} onChange={setHeight} min={0} unit="cm" />
          <NumberField id="neck" label="Neck circumference" value={neck} onChange={setNeck} min={0} unit="cm" />
          <NumberField id="waist" label="Waist circumference" value={waist} onChange={setWaist} min={0} unit="cm" />
          {female && (
            <NumberField id="hip" label="Hip circumference" value={hip} onChange={setHip} min={0} unit="cm" />
          )}
          <NumberField
            id="weight"
            label="Weight (optional)"
            value={weight}
            onChange={setWeight}
            min={0}
            unit="kg"
            hint="for fat/lean mass"
          />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Body fat"
              value={`${formatNumber(bf, { maximumFractionDigits: 1 })}%`}
              sub={<span className="font-semibold text-primary">{cat}</span>}
            />
            <ResultGrid cols={2}>
              <ResultStat label="Category" value={cat} highlight />
              {wt > 0 && (
                <ResultStat label="Fat mass" value={`${formatNumber(fatMass, { maximumFractionDigits: 1 })} kg`} />
              )}
              {wt > 0 && (
                <ResultStat label="Lean mass" value={`${formatNumber(leanMass, { maximumFractionDigits: 1 })} kg`} />
              )}
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Enter valid measurements (waist must exceed neck).</ResultPlaceholder>
        )
      }
      resultText={valid ? `Body fat: ${round(bf, 1)}% (${cat})` : ""}
      onReset={() => {
        setHeight("");
        setNeck("");
        setWaist("");
        setHip("");
        setWeight("");
      }}
      formula={
        <p>
          US Navy method. Male:{" "}
          <Formula>495 / (1.0324 − 0.19077·log₁₀(waist − neck) + 0.15456·log₁₀(height)) − 450</Formula>.
          Female uses <Formula>(waist + hip − neck)</Formula> with female coefficients.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              female ? (
                <>waist + hip − neck = {wa} + {hp} − {n} = {formatNumber(wa + hp - n)} cm</>
              ) : (
                <>waist − neck = {wa} − {n} = {formatNumber(wa - n)} cm</>
              ),
              <>log₁₀(height) = log₁₀({h}) = {formatNumber(Math.log10(h), { maximumFractionDigits: 4 })}</>,
              <>Body fat = {formatNumber(bf, { maximumFractionDigits: 1 })}%</>,
              wt > 0 ? (
                <>Fat mass = {formatNumber(bf, { maximumFractionDigits: 1 })}% × {wt} = {formatNumber(fatMass, { maximumFractionDigits: 1 })} kg</>
              ) : (
                <>Add weight to see fat &amp; lean mass.</>
              ),
            ]}
          />
        ) : undefined
      }
      note="Circumference-based estimates are approximate; DEXA or hydrostatic weighing are more accurate."
    />
  );
}
