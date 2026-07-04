"use client";
// Ideal weight calculator: Devine, Robinson, Miller and Hamwi formulas by gender & height.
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

export default function IdealWeightCalculator() {
  const [gender, setGender] = useState("male");
  const [height, setHeight] = useState("175");

  const h = parseFloat(height) || 0;
  const valid = h > 0;

  const male = gender === "male";
  const heightIn = h / 2.54;
  const over60 = Math.max(0, heightIn - 60);

  const devine = male ? 50 + 2.3 * over60 : 45.5 + 2.3 * over60;
  const robinson = male ? 52 + 1.9 * over60 : 49 + 1.7 * over60;
  const miller = male ? 56.2 + 1.41 * over60 : 53.1 + 1.36 * over60;
  const hamwi = male ? 48 + 2.7 * over60 : 45.5 + 2.2 * over60;

  const avg = (devine + robinson + miller + hamwi) / 4;

  const fmt = (n: number) => `${formatNumber(n, { maximumFractionDigits: 1 })} kg`;

  return (
    <CalcShell
      inputsTitle="Your details"
      resultsTitle="Ideal body weight"
      inputs={
        <>
          <SelectField label="Gender" value={gender} onChange={setGender} options={genderOptions} />
          <NumberField id="height" label="Height" value={height} onChange={setHeight} min={0} unit="cm" />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Average ideal weight"
              value={fmt(avg)}
              sub="mean of four common formulas"
            />
            <ResultGrid cols={2}>
              <ResultStat label="Devine" value={fmt(devine)} />
              <ResultStat label="Robinson" value={fmt(robinson)} />
              <ResultStat label="Miller" value={fmt(miller)} />
              <ResultStat label="Hamwi" value={fmt(hamwi)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Ideal weight (avg): ${round(avg, 1)} kg` : ""}
      onReset={() => setHeight("")}
      formula={
        <p>
          Each formula scales from a base weight at 5 ft (60 in). Devine (male):{" "}
          <Formula>50 + 2.3 × (in − 60)</Formula>. Robinson, Miller and Hamwi use different
          base weights and per-inch increments.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Height in inches = {h} / 2.54 = {formatNumber(heightIn, { maximumFractionDigits: 1 })} in</>,
              <>Inches over 5 ft = {formatNumber(heightIn, { maximumFractionDigits: 1 })} − 60 = {formatNumber(over60, { maximumFractionDigits: 1 })} in</>,
              <>Devine = {fmt(devine)}, Robinson = {fmt(robinson)}, Miller = {fmt(miller)}, Hamwi = {fmt(hamwi)}</>,
              <>Average = {fmt(avg)}</>,
            ]}
          />
        ) : undefined
      }
      note="Ideal-weight formulas are population estimates and don't account for build or muscle mass."
    />
  );
}
