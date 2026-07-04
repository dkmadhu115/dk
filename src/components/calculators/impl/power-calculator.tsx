"use client";
// Electrical power from V&I, I&R or V&R.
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
import { formatNumber } from "@/lib/format";

const givenOptions = [
  { value: "VI", label: "Voltage & Current" },
  { value: "IR", label: "Current & Resistance" },
  { value: "VR", label: "Voltage & Resistance" },
];

const spec: Record<
  string,
  { a: { label: string; unit: string }; b: { label: string; unit: string }; formula: string }
> = {
  VI: { a: { label: "Voltage", unit: "V" }, b: { label: "Current", unit: "A" }, formula: "P = V·I" },
  IR: { a: { label: "Current", unit: "A" }, b: { label: "Resistance", unit: "Ω" }, formula: "P = I²·R" },
  VR: { a: { label: "Voltage", unit: "V" }, b: { label: "Resistance", unit: "Ω" }, formula: "P = V²/R" },
};

export default function PowerCalculator() {
  const [given, setGiven] = useState("VI");
  const [aVal, setAVal] = useState("230");
  const [bVal, setBVal] = useState("10");

  const s = spec[given];
  const a = parseFloat(aVal);
  const b = parseFloat(bVal);
  const valid = isFinite(a) && isFinite(b) && a > 0 && b > 0;

  let P = 0;
  if (valid) {
    if (given === "VI") P = a * b;
    else if (given === "IR") P = a * a * b;
    else P = (a * a) / b;
  }

  return (
    <CalcShell
      inputsTitle="Given values"
      resultsTitle="Power"
      inputs={
        <>
          <SelectField label="Given" value={given} onChange={setGiven} options={givenOptions} />
          <NumberField id="pw-a" label={s.a.label} value={aVal} onChange={setAVal} min={0} unit={s.a.unit} />
          <NumberField id="pw-b" label={s.b.label} value={bVal} onChange={setBVal} min={0} unit={s.b.unit} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Power" value={`${formatNumber(P, { maximumFractionDigits: 3 })} W`} sub={s.formula} />
            <ResultGrid cols={2}>
              <ResultStat label="Power (W)" value={`${formatNumber(P, { maximumFractionDigits: 3 })} W`} highlight />
              <ResultStat label="Power (kW)" value={`${formatNumber(P / 1000, { maximumFractionDigits: 4 })} kW`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Power = ${formatNumber(P, { maximumFractionDigits: 3 })} W (${formatNumber(P / 1000, { maximumFractionDigits: 4 })} kW)` : ""}
      onReset={() => {
        setGiven("VI");
        setAVal("230");
        setBVal("10");
      }}
      formula={
        <p>
          <Formula>P = V·I</Formula>, <Formula>P = I²·R</Formula>, <Formula>P = V²/R</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>
                {s.a.label} = {formatNumber(a)} {s.a.unit}, {s.b.label} = {formatNumber(b)} {s.b.unit}
              </>,
              <>
                {s.formula} = {formatNumber(P, { maximumFractionDigits: 3 })} W
              </>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
