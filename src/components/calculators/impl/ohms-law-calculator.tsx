"use client";
// Ohm's law: solve for V, I, R or P from two known quantities, plus power.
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

const solveOptions = [
  { value: "V", label: "Voltage (V)" },
  { value: "I", label: "Current (I)" },
  { value: "R", label: "Resistance (R)" },
  { value: "P", label: "Power (P)" },
];

// Which two inputs are needed for each target.
const inputSpec: Record<
  string,
  { a: { key: string; label: string; unit: string }; b: { key: string; label: string; unit: string } }
> = {
  V: { a: { key: "I", label: "Current", unit: "A" }, b: { key: "R", label: "Resistance", unit: "Ω" } },
  I: { a: { key: "V", label: "Voltage", unit: "V" }, b: { key: "R", label: "Resistance", unit: "Ω" } },
  R: { a: { key: "V", label: "Voltage", unit: "V" }, b: { key: "I", label: "Current", unit: "A" } },
  P: { a: { key: "V", label: "Voltage", unit: "V" }, b: { key: "I", label: "Current", unit: "A" } },
};

export default function OhmsLawCalculator() {
  const [solve, setSolve] = useState("V");
  const [aVal, setAVal] = useState("2");
  const [bVal, setBVal] = useState("10");

  const spec = inputSpec[solve];
  const a = parseFloat(aVal);
  const b = parseFloat(bVal);
  const valid = isFinite(a) && isFinite(b) && a > 0 && b > 0;

  let V = 0;
  let I = 0;
  let R = 0;
  let P = 0;
  if (valid) {
    if (solve === "V") {
      I = a;
      R = b;
      V = I * R;
    } else if (solve === "I") {
      V = a;
      R = b;
      I = V / R;
    } else if (solve === "R") {
      V = a;
      I = b;
      R = V / I;
    } else {
      V = a;
      I = b;
    }
    P = V * I;
  }

  const heroMap: Record<string, { label: string; value: string }> = {
    V: { label: "Voltage", value: `${formatNumber(V, { maximumFractionDigits: 4 })} V` },
    I: { label: "Current", value: `${formatNumber(I, { maximumFractionDigits: 4 })} A` },
    R: { label: "Resistance", value: `${formatNumber(R, { maximumFractionDigits: 4 })} Ω` },
    P: { label: "Power", value: `${formatNumber(P, { maximumFractionDigits: 4 })} W` },
  };
  const hero = heroMap[solve];

  return (
    <CalcShell
      inputsTitle="Known values"
      resultsTitle="Solution"
      inputs={
        <>
          <SelectField label="Solve for" value={solve} onChange={setSolve} options={solveOptions} />
          <NumberField
            id="ohm-a"
            label={spec.a.label}
            value={aVal}
            onChange={setAVal}
            min={0}
            unit={spec.a.unit}
          />
          <NumberField
            id="ohm-b"
            label={spec.b.label}
            value={bVal}
            onChange={setBVal}
            min={0}
            unit={spec.b.unit}
          />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label={hero.label} value={hero.value} sub="from Ohm's law" />
            <ResultGrid cols={2}>
              <ResultStat label="Voltage (V)" value={`${formatNumber(V, { maximumFractionDigits: 4 })} V`} highlight={solve === "V"} />
              <ResultStat label="Current (I)" value={`${formatNumber(I, { maximumFractionDigits: 4 })} A`} highlight={solve === "I"} />
              <ResultStat label="Resistance (R)" value={`${formatNumber(R, { maximumFractionDigits: 4 })} Ω`} highlight={solve === "R"} />
              <ResultStat label="Power (P)" value={`${formatNumber(P, { maximumFractionDigits: 4 })} W`} highlight={solve === "P"} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={
        valid
          ? `V=${formatNumber(V, { maximumFractionDigits: 4 })} V, I=${formatNumber(I, { maximumFractionDigits: 4 })} A, R=${formatNumber(R, { maximumFractionDigits: 4 })} Ω, P=${formatNumber(P, { maximumFractionDigits: 4 })} W`
          : ""
      }
      onReset={() => {
        setSolve("V");
        setAVal("2");
        setBVal("10");
      }}
      formula={
        <p>
          <Formula>V = I·R</Formula>, <Formula>P = V·I = I²·R = V²/R</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>
                {spec.a.label} = {formatNumber(a, { maximumFractionDigits: 4 })} {spec.a.unit}, {spec.b.label} ={" "}
                {formatNumber(b, { maximumFractionDigits: 4 })} {spec.b.unit}
              </>,
              <>
                {hero.label} = {hero.value}
              </>,
              <>
                Power = V·I = {formatNumber(V, { maximumFractionDigits: 4 })} × {formatNumber(I, { maximumFractionDigits: 4 })} ={" "}
                {formatNumber(P, { maximumFractionDigits: 4 })} W
              </>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
