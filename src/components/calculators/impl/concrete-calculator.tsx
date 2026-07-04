"use client";
// Concrete calculator: estimate cement bags, sand and aggregate from slab dimensions and mix ratio.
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
  ChartContainer,
  CHART_COLORS,
} from "@/components/calculators/shared";
import { formatNumber, round } from "@/lib/format";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const MIXES: Record<string, { label: string; parts: [number, number, number] }> = {
  M5: { label: "M5 (1:5:10)", parts: [1, 5, 10] },
  M7_5: { label: "M7.5 (1:4:8)", parts: [1, 4, 8] },
  M10: { label: "M10 (1:3:6)", parts: [1, 3, 6] },
  M15: { label: "M15 (1:2:4)", parts: [1, 2, 4] },
  M20: { label: "M20 (1:1.5:3)", parts: [1, 1.5, 3] },
};

const mixOptions = Object.entries(MIXES).map(([value, m]) => ({ value, label: m.label }));

export default function ConcreteCalculator() {
  const [length, setLength] = useState("5");
  const [width, setWidth] = useState("4");
  const [depth, setDepth] = useState("0.15");
  const [mix, setMix] = useState("M20");

  const L = parseFloat(length) || 0;
  const W = parseFloat(width) || 0;
  const D = parseFloat(depth) || 0;
  const valid = L > 0 && W > 0 && D > 0;

  const parts = MIXES[mix].parts;
  const sum = parts[0] + parts[1] + parts[2];

  const wetVolume = L * W * D;
  const dryVolume = wetVolume * 1.54;
  const cementVol = dryVolume * (parts[0] / sum);
  const sandVol = dryVolume * (parts[1] / sum);
  const aggVol = dryVolume * (parts[2] / sum);
  const cementBags = (cementVol * 1440) / 50;

  const pieData = [
    { name: "Cement", value: round(cementVol, 3) },
    { name: "Sand", value: round(sandVol, 3) },
    { name: "Aggregate", value: round(aggVol, 3) },
  ];

  return (
    <CalcShell
      inputsTitle="Slab dimensions"
      resultsTitle="Materials"
      note={
        <p>
          Assumes cement density of 1440 kg/m&sup3; and 50 kg bags. A 1.54 dry
          volume factor accounts for voids &amp; compaction. Actual quantities
          vary with moisture, wastage and site conditions.
        </p>
      }
      inputs={
        <>
          <NumberField id="length" label="Length" value={length} onChange={setLength} min={0} step="any" unit="m" />
          <NumberField id="width" label="Width" value={width} onChange={setWidth} min={0} step="any" unit="m" />
          <NumberField id="depth" label="Depth / thickness" value={depth} onChange={setDepth} min={0} step="any" unit="m" />
          <SelectField label="Mix ratio (cement:sand:aggregate)" value={mix} onChange={setMix} options={mixOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Wet concrete volume"
              value={`${formatNumber(wetVolume, { maximumFractionDigits: 3 })} m³`}
              sub={`Dry volume ${formatNumber(dryVolume, { maximumFractionDigits: 3 })} m³ (×1.54)`}
            />
            <ResultGrid cols={2}>
              <ResultStat label="Cement" value={`${formatNumber(cementBags, { maximumFractionDigits: 1 })} bags`} highlight />
              <ResultStat label="Cement volume" value={`${formatNumber(cementVol, { maximumFractionDigits: 3 })} m³`} />
              <ResultStat label="Sand" value={`${formatNumber(sandVol, { maximumFractionDigits: 3 })} m³`} />
              <ResultStat label="Aggregate" value={`${formatNumber(aggVol, { maximumFractionDigits: 3 })} m³`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={
        valid
          ? `Concrete for ${formatNumber(wetVolume, { maximumFractionDigits: 3 })} m³ (${MIXES[mix].label}): ${formatNumber(cementBags, { maximumFractionDigits: 1 })} cement bags, ${formatNumber(sandVol, { maximumFractionDigits: 3 })} m³ sand, ${formatNumber(aggVol, { maximumFractionDigits: 3 })} m³ aggregate`
          : ""
      }
      onReset={() => {
        setLength("5");
        setWidth("4");
        setDepth("0.15");
        setMix("M20");
      }}
      formula={
        <p>
          <Formula>wet = L·W·D</Formula>, <Formula>dry = wet·1.54</Formula>. Each
          material = dry·(part / sum of parts). Cement bags ={" "}
          <Formula>cementVol·1440 / 50</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Wet volume = {L} × {W} × {D} = {formatNumber(wetVolume, { maximumFractionDigits: 3 })} m³</>,
              <>Dry volume = {formatNumber(wetVolume, { maximumFractionDigits: 3 })} × 1.54 = {formatNumber(dryVolume, { maximumFractionDigits: 3 })} m³</>,
              <>Sum of ratio parts = {parts[0]} + {parts[1]} + {parts[2]} = {sum}</>,
              <>Cement = {formatNumber(dryVolume, { maximumFractionDigits: 3 })} × {parts[0]}/{sum} = {formatNumber(cementVol, { maximumFractionDigits: 3 })} m³</>,
              <>Cement bags = {formatNumber(cementVol, { maximumFractionDigits: 3 })} × 1440 / 50 = {formatNumber(cementBags, { maximumFractionDigits: 1 })}</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Material volume split (m³)">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => `${formatNumber(Number(v), { maximumFractionDigits: 3 })} m³`}
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
              />
              <Legend />
            </PieChart>
          </ChartContainer>
        ) : undefined
      }
    />
  );
}
