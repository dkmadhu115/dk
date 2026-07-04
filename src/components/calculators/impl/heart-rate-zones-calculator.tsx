"use client";
// Heart rate zones calculator: max HR and 5 training zones, with optional Karvonen (resting HR).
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

const methodOptions = [
  { value: "max", label: "Fox (220 − age)" },
  { value: "tanaka", label: "Tanaka (208 − 0.7 × age)" },
];

const zones = [
  { name: "Zone 1 — Recovery", low: 0.5, high: 0.6 },
  { name: "Zone 2 — Endurance", low: 0.6, high: 0.7 },
  { name: "Zone 3 — Aerobic", low: 0.7, high: 0.8 },
  { name: "Zone 4 — Threshold", low: 0.8, high: 0.9 },
  { name: "Zone 5 — Maximum", low: 0.9, high: 1.0 },
];

export default function HeartRateZonesCalculator() {
  const [age, setAge] = useState("30");
  const [resting, setResting] = useState("");
  const [method, setMethod] = useState("max");

  const a = parseFloat(age) || 0;
  const rest = parseFloat(resting) || 0;
  const valid = a > 0;
  const useKarvonen = rest > 0;

  const maxHR = valid ? (method === "tanaka" ? 208 - 0.7 * a : 220 - a) : 0;

  function zoneBpm(pct: number): number {
    return useKarvonen ? (maxHR - rest) * pct + rest : maxHR * pct;
  }

  return (
    <CalcShell
      inputsTitle="Your details"
      resultsTitle="Training zones"
      inputs={
        <>
          <NumberField id="age" label="Age" value={age} onChange={setAge} min={0} unit="yrs" />
          <NumberField
            id="resting"
            label="Resting heart rate (optional)"
            value={resting}
            onChange={setResting}
            min={0}
            unit="bpm"
            hint="enables Karvonen"
          />
          <SelectField label="Max HR method" value={method} onChange={setMethod} options={methodOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Maximum heart rate"
              value={`${formatNumber(maxHR, { maximumFractionDigits: 0 })} bpm`}
              sub={useKarvonen ? `Karvonen (resting ${rest} bpm)` : "% of max HR"}
            />
            <ResultGrid cols={1}>
              {zones.map((z) => (
                <ResultStat
                  key={z.name}
                  label={`${z.name} (${Math.round(z.low * 100)}–${Math.round(z.high * 100)}%)`}
                  value={`${formatNumber(zoneBpm(z.low), { maximumFractionDigits: 0 })}–${formatNumber(zoneBpm(z.high), { maximumFractionDigits: 0 })} bpm`}
                  highlight={z.name.startsWith("Zone 2")}
                />
              ))}
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Max HR: ${round(maxHR, 0)} bpm · Zone 2: ${round(zoneBpm(0.6), 0)}–${round(zoneBpm(0.7), 0)} bpm` : ""}
      onReset={() => {
        setAge("");
        setResting("");
      }}
      formula={
        <p>
          Max HR: <Formula>220 − age</Formula> (Fox) or <Formula>208 − 0.7 × age</Formula> (Tanaka).
          With a resting HR, zones use Karvonen:{" "}
          <Formula>target = (max − rest) × % + rest</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              method === "tanaka" ? (
                <>Max HR = 208 − 0.7 × {a} = {formatNumber(maxHR, { maximumFractionDigits: 0 })} bpm</>
              ) : (
                <>Max HR = 220 − {a} = {formatNumber(maxHR, { maximumFractionDigits: 0 })} bpm</>
              ),
              useKarvonen ? (
                <>Heart rate reserve = {formatNumber(maxHR, { maximumFractionDigits: 0 })} − {rest} = {formatNumber(maxHR - rest, { maximumFractionDigits: 0 })} bpm</>
              ) : (
                <>Zones are percentages of max HR (add resting HR for the Karvonen method).</>
              ),
              <>Zone 2 = {formatNumber(zoneBpm(0.6), { maximumFractionDigits: 0 })}–{formatNumber(zoneBpm(0.7), { maximumFractionDigits: 0 })} bpm</>,
              <>Zone 5 = {formatNumber(zoneBpm(0.9), { maximumFractionDigits: 0 })}–{formatNumber(zoneBpm(1.0), { maximumFractionDigits: 0 })} bpm</>,
            ]}
          />
        ) : undefined
      }
      note="Formula-based max HR estimates can vary ±10–12 bpm between individuals. A lab or field test is more precise."
    />
  );
}
