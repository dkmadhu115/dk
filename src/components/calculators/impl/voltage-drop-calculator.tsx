"use client";
// Voltage drop across a conductor for single- or three-phase circuits.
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

const materials: Record<string, { label: string; rho: number }> = {
  copper: { label: "Copper (ρ=0.0175)", rho: 0.0175 },
  aluminum: { label: "Aluminum (ρ=0.0282)", rho: 0.0282 },
};

const phases: Record<string, { label: string; factor: number }> = {
  single: { label: "Single-phase (2×)", factor: 2 },
  three: { label: "Three-phase (√3×)", factor: 1.732 },
};

const materialOptions = Object.entries(materials).map(([value, m]) => ({ value, label: m.label }));
const phaseOptions = Object.entries(phases).map(([value, p]) => ({ value, label: p.label }));

export default function VoltageDropCalculator() {
  const [material, setMaterial] = useState("copper");
  const [phase, setPhase] = useState("single");
  const [length, setLength] = useState("30");
  const [current, setCurrent] = useState("16");
  const [area, setArea] = useState("2.5");
  const [supply, setSupply] = useState("230");

  const rho = materials[material].rho;
  const factor = phases[phase].factor;
  const L = parseFloat(length);
  const I = parseFloat(current);
  const A = parseFloat(area);
  const Vs = parseFloat(supply);

  const valid = [L, I, A, Vs].every((n) => isFinite(n)) && L > 0 && I > 0 && A > 0 && Vs > 0;

  const vdrop = valid ? (factor * rho * L * I) / A : 0;
  const pct = valid ? (vdrop / Vs) * 100 : 0;
  const endV = valid ? Vs - vdrop : 0;

  return (
    <CalcShell
      inputsTitle="Circuit details"
      resultsTitle="Voltage drop"
      inputs={
        <>
          <SelectField label="Conductor material" value={material} onChange={setMaterial} options={materialOptions} />
          <SelectField label="Phase" value={phase} onChange={setPhase} options={phaseOptions} />
          <NumberField id="vd-len" label="One-way length" value={length} onChange={setLength} min={0} unit="m" />
          <NumberField id="vd-cur" label="Current" value={current} onChange={setCurrent} min={0} unit="A" />
          <NumberField id="vd-area" label="Cross-section area" value={area} onChange={setArea} min={0} unit="mm²" />
          <NumberField id="vd-sup" label="Supply voltage" value={supply} onChange={setSupply} min={0} unit="V" />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Voltage drop"
              value={`${formatNumber(vdrop, { maximumFractionDigits: 3 })} V`}
              sub={`${formatNumber(pct, { maximumFractionDigits: 2 })}% of supply`}
            />
            <ResultGrid cols={2}>
              <ResultStat label="Drop %" value={`${formatNumber(pct, { maximumFractionDigits: 2 })} %`} highlight={pct > 5} />
              <ResultStat label="End voltage" value={`${formatNumber(endV, { maximumFractionDigits: 2 })} V`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={
        valid
          ? `Voltage drop ${formatNumber(vdrop, { maximumFractionDigits: 3 })} V (${formatNumber(pct, { maximumFractionDigits: 2 })}%), end voltage ${formatNumber(endV, { maximumFractionDigits: 2 })} V`
          : ""
      }
      onReset={() => {
        setMaterial("copper");
        setPhase("single");
        setLength("30");
        setCurrent("16");
        setArea("2.5");
        setSupply("230");
      }}
      note="Values over ~3–5% typically warrant a larger conductor."
      formula={
        <p>
          <Formula>Vdrop = factor · ρ · L · I / A</Formula> (factor: single-phase = 2, three-phase = √3).
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>
                Vdrop = {factor} × {rho} × {formatNumber(L)} × {formatNumber(I)} / {formatNumber(A)} ={" "}
                {formatNumber(vdrop, { maximumFractionDigits: 3 })} V
              </>,
              <>
                % drop = {formatNumber(vdrop, { maximumFractionDigits: 3 })} / {formatNumber(Vs)} × 100 ={" "}
                {formatNumber(pct, { maximumFractionDigits: 2 })}%
              </>,
              <>
                End voltage = {formatNumber(Vs)} − {formatNumber(vdrop, { maximumFractionDigits: 3 })} ={" "}
                {formatNumber(endV, { maximumFractionDigits: 2 })} V
              </>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
