"use client";
// Cement calculator: estimate cement bags and sand for mortar from volume (or area×thickness) and mix ratio.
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

const RATIOS: Record<string, number> = { "1:3": 3, "1:4": 4, "1:5": 5, "1:6": 6 };
const ratioOptions = Object.keys(RATIOS).map((r) => ({ value: r, label: `${r} (cement:sand)` }));
const modeOptions = [
  { value: "volume", label: "Enter dry volume directly" },
  { value: "area", label: "Area × thickness" },
];

const DRY_FACTOR = 1.33; // mortar dry-volume factor
const CEMENT_DENSITY = 1440; // kg/m³
const BAG_KG = 50;

export default function CementCalculator() {
  const [mode, setMode] = useState("volume");
  const [volume, setVolume] = useState("1");
  const [area, setArea] = useState("10");
  const [thickness, setThickness] = useState("0.012");
  const [ratio, setRatio] = useState("1:6");

  const vol = parseFloat(volume) || 0;
  const A = parseFloat(area) || 0;
  const t = parseFloat(thickness) || 0;
  const wetVolume = mode === "volume" ? vol : A * t;
  const valid = wetVolume > 0;

  const sandParts = RATIOS[ratio];
  const dryVolume = wetVolume * DRY_FACTOR;
  const cementVol = dryVolume * (1 / (1 + sandParts));
  const sandVol = dryVolume * (sandParts / (1 + sandParts));
  const cementBags = (cementVol * CEMENT_DENSITY) / BAG_KG;

  return (
    <CalcShell
      inputsTitle="Mortar details"
      resultsTitle="Cement estimate"
      note={
        <p>
          Estimate for mortar. Uses a dry-volume factor of 1.33, cement density
          1440 kg/m&sup3; and 50 kg bags. Real usage varies with wastage,
          workability and sand bulking.
        </p>
      }
      inputs={
        <>
          <SelectField label="Input method" value={mode} onChange={setMode} options={modeOptions} />
          {mode === "volume" ? (
            <NumberField id="volume" label="Dry / wet mortar volume" value={volume} onChange={setVolume} min={0} step="any" unit="m³" />
          ) : (
            <>
              <NumberField id="area" label="Area" value={area} onChange={setArea} min={0} step="any" unit="m²" />
              <NumberField id="thickness" label="Thickness" value={thickness} onChange={setThickness} min={0} step="any" unit="m" />
            </>
          )}
          <SelectField label="Mix ratio" value={ratio} onChange={setRatio} options={ratioOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Cement required"
              value={`${formatNumber(cementBags, { maximumFractionDigits: 1 })} bags`}
              sub={`${formatNumber(cementVol, { maximumFractionDigits: 3 })} m³ of cement`}
            />
            <ResultGrid cols={2}>
              <ResultStat label="Mortar volume" value={`${formatNumber(wetVolume, { maximumFractionDigits: 3 })} m³`} />
              <ResultStat label="Dry volume (×1.33)" value={`${formatNumber(dryVolume, { maximumFractionDigits: 3 })} m³`} />
              <ResultStat label="Sand" value={`${formatNumber(sandVol, { maximumFractionDigits: 3 })} m³`} highlight />
              <ResultStat label="Ratio" value={ratio} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={
        valid
          ? `Mortar ${formatNumber(wetVolume, { maximumFractionDigits: 3 })} m³ (${ratio}): ${formatNumber(cementBags, { maximumFractionDigits: 1 })} cement bags + ${formatNumber(sandVol, { maximumFractionDigits: 3 })} m³ sand`
          : ""
      }
      onReset={() => {
        setMode("volume");
        setVolume("1");
        setArea("10");
        setThickness("0.012");
        setRatio("1:6");
      }}
      formula={
        <p>
          <Formula>dry = volume · 1.33</Formula>, cement volume ={" "}
          <Formula>dry · (1 / (1 + ratio))</Formula>, cement bags ={" "}
          <Formula>cementVol · 1440 / 50</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              mode === "area" ? (
                <>Wet volume = {A} m² × {t} m = {formatNumber(wetVolume, { maximumFractionDigits: 3 })} m³</>
              ) : (
                <>Wet volume = {formatNumber(wetVolume, { maximumFractionDigits: 3 })} m³</>
              ),
              <>Dry volume = {formatNumber(wetVolume, { maximumFractionDigits: 3 })} × 1.33 = {formatNumber(dryVolume, { maximumFractionDigits: 3 })} m³</>,
              <>Cement volume = {formatNumber(dryVolume, { maximumFractionDigits: 3 })} × 1/(1+{sandParts}) = {formatNumber(cementVol, { maximumFractionDigits: 3 })} m³</>,
              <>Cement bags = {formatNumber(cementVol, { maximumFractionDigits: 3 })} × 1440 / 50 = {formatNumber(cementBags, { maximumFractionDigits: 1 })}</>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
