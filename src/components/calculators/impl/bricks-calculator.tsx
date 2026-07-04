"use client";
// Bricks calculator: estimate brick count plus mortar cement & sand for a wall.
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

const THICKNESS: Record<string, number> = { half: 0.115, full: 0.23 };
const thicknessOptions = [
  { value: "half", label: "Half brick (0.115 m)" },
  { value: "full", label: "Full brick (0.23 m)" },
];

// Standard brick 0.19×0.09×0.09 m + 10 mm mortar → 0.20×0.10×0.10 m.
const BRICK_WITH_MORTAR = 0.2 * 0.1 * 0.1; // 0.002 m³
const WASTAGE = 0.05; // 5%
const MORTAR_FRACTION = 0.3; // ~30% of wall volume
const MORTAR_DRY = 1.33;
const CEMENT_DENSITY = 1440;
const BAG_KG = 50;
const MORTAR_SAND_PARTS = 6; // 1:6

export default function BricksCalculator() {
  const [length, setLength] = useState("5");
  const [height, setHeight] = useState("3");
  const [thickness, setThickness] = useState("half");

  const L = parseFloat(length) || 0;
  const H = parseFloat(height) || 0;
  const valid = L > 0 && H > 0;

  const t = THICKNESS[thickness];
  const wallVolume = L * H * t;
  const bricksRaw = wallVolume / BRICK_WITH_MORTAR;
  const bricks = Math.ceil(bricksRaw * (1 + WASTAGE));

  const mortarVolume = wallVolume * MORTAR_FRACTION;
  const mortarDry = mortarVolume * MORTAR_DRY;
  const cementVol = mortarDry * (1 / (1 + MORTAR_SAND_PARTS));
  const sandVol = mortarDry * (MORTAR_SAND_PARTS / (1 + MORTAR_SAND_PARTS));
  const cementBags = (cementVol * CEMENT_DENSITY) / BAG_KG;

  return (
    <CalcShell
      inputsTitle="Wall dimensions"
      resultsTitle="Bricks & mortar"
      note={
        <p>
          Assumes a standard 0.19×0.09×0.09 m brick with a 10 mm mortar joint
          (0.20×0.10×0.10 m effective), 5% wastage and a 1:6 mortar mix at ~30%
          of wall volume. Cement density 1440 kg/m&sup3;, 50 kg bags.
        </p>
      }
      inputs={
        <>
          <NumberField id="length" label="Wall length" value={length} onChange={setLength} min={0} step="any" unit="m" />
          <NumberField id="height" label="Wall height" value={height} onChange={setHeight} min={0} step="any" unit="m" />
          <SelectField label="Wall thickness" value={thickness} onChange={setThickness} options={thicknessOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Bricks required"
              value={formatNumber(bricks, { maximumFractionDigits: 0 })}
              sub={`Includes 5% wastage · wall ${formatNumber(wallVolume, { maximumFractionDigits: 3 })} m³`}
            />
            <ResultGrid cols={2}>
              <ResultStat label="Mortar volume" value={`${formatNumber(mortarVolume, { maximumFractionDigits: 3 })} m³`} />
              <ResultStat label="Cement" value={`${formatNumber(cementBags, { maximumFractionDigits: 1 })} bags`} highlight />
              <ResultStat label="Sand" value={`${formatNumber(sandVol, { maximumFractionDigits: 3 })} m³`} />
              <ResultStat label="Bricks (no wastage)" value={formatNumber(Math.ceil(bricksRaw), { maximumFractionDigits: 0 })} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={
        valid
          ? `Wall ${L}×${H} m: ${formatNumber(bricks, { maximumFractionDigits: 0 })} bricks, ${formatNumber(cementBags, { maximumFractionDigits: 1 })} cement bags, ${formatNumber(sandVol, { maximumFractionDigits: 3 })} m³ sand`
          : ""
      }
      onReset={() => {
        setLength("5");
        setHeight("3");
        setThickness("half");
      }}
      formula={
        <p>
          <Formula>wallVol = L·H·thickness</Formula>, bricks ={" "}
          <Formula>wallVol / 0.002 · 1.05</Formula>. Mortar ~30% of wall volume;
          cement bags from dry mortar (×1.33) at 1:6.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Wall volume = {L} × {H} × {t} = {formatNumber(wallVolume, { maximumFractionDigits: 3 })} m³</>,
              <>Bricks = {formatNumber(wallVolume, { maximumFractionDigits: 3 })} / 0.002 = {formatNumber(bricksRaw, { maximumFractionDigits: 1 })}</>,
              <>With 5% wastage = {formatNumber(bricksRaw, { maximumFractionDigits: 1 })} × 1.05 → {formatNumber(bricks, { maximumFractionDigits: 0 })}</>,
              <>Mortar = 30% × {formatNumber(wallVolume, { maximumFractionDigits: 3 })} = {formatNumber(mortarVolume, { maximumFractionDigits: 3 })} m³</>,
              <>Cement bags = {formatNumber(mortarDry, { maximumFractionDigits: 3 })} × 1/7 × 1440 / 50 = {formatNumber(cementBags, { maximumFractionDigits: 1 })}</>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
