"use client";
// 4-band resistor color code decoder with colored swatches.
import { useState } from "react";
import {
  CalcShell,
  Field,
  SelectField,
  ResultHero,
  ResultStat,
  ResultGrid,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatNumber } from "@/lib/format";

const COLOR_HEX: Record<string, string> = {
  black: "#000000",
  brown: "#7a3b10",
  red: "#e11d1d",
  orange: "#f97316",
  yellow: "#facc15",
  green: "#16a34a",
  blue: "#2563eb",
  violet: "#7c3aed",
  grey: "#6b7280",
  white: "#f8fafc",
  gold: "#c8a032",
  silver: "#c0c0c0",
};

const digitBands = [
  { value: "black", digit: 0 },
  { value: "brown", digit: 1 },
  { value: "red", digit: 2 },
  { value: "orange", digit: 3 },
  { value: "yellow", digit: 4 },
  { value: "green", digit: 5 },
  { value: "blue", digit: 6 },
  { value: "violet", digit: 7 },
  { value: "grey", digit: 8 },
  { value: "white", digit: 9 },
];

const multiplierBands = [
  { value: "black", mult: 1, label: "Black ×1" },
  { value: "brown", mult: 10, label: "Brown ×10" },
  { value: "red", mult: 100, label: "Red ×100" },
  { value: "orange", mult: 1_000, label: "Orange ×1k" },
  { value: "yellow", mult: 10_000, label: "Yellow ×10k" },
  { value: "green", mult: 100_000, label: "Green ×100k" },
  { value: "blue", mult: 1_000_000, label: "Blue ×1M" },
  { value: "gold", mult: 0.1, label: "Gold ×0.1" },
  { value: "silver", mult: 0.01, label: "Silver ×0.01" },
];

const toleranceBands = [
  { value: "brown", tol: 1, label: "Brown ±1%" },
  { value: "red", tol: 2, label: "Red ±2%" },
  { value: "gold", tol: 5, label: "Gold ±5%" },
  { value: "silver", tol: 10, label: "Silver ±10%" },
];

const digitOptions = digitBands.map((d) => ({
  value: d.value,
  label: `${d.value[0].toUpperCase()}${d.value.slice(1)} (${d.digit})`,
}));

function Swatch({ color }: { color: string }) {
  return (
    <span
      className="inline-block h-4 w-4 rounded-sm border border-border align-middle"
      style={{ backgroundColor: COLOR_HEX[color] }}
      aria-hidden
    />
  );
}

// A Field-wrapped select that shows a color swatch next to the label value.
function BandSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <Field label={label} hint={<Swatch color={value} />}>
      <Select value={value} onValueChange={(v) => onChange(v ?? "")}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              <span className="flex items-center gap-2">
                <Swatch color={o.value} />
                {o.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

function formatOhms(v: number): string {
  if (v >= 1_000_000) return `${formatNumber(v / 1_000_000, { maximumFractionDigits: 3 })} MΩ`;
  if (v >= 1_000) return `${formatNumber(v / 1_000, { maximumFractionDigits: 3 })} kΩ`;
  return `${formatNumber(v, { maximumFractionDigits: 3 })} Ω`;
}

export default function ResistorColorCodeCalculator() {
  const [b1, setB1] = useState("brown");
  const [b2, setB2] = useState("black");
  const [mult, setMult] = useState("red");
  const [tol, setTol] = useState("gold");

  const d1 = digitBands.find((d) => d.value === b1)?.digit ?? 0;
  const d2 = digitBands.find((d) => d.value === b2)?.digit ?? 0;
  const m = multiplierBands.find((x) => x.value === mult)?.mult ?? 1;
  const t = toleranceBands.find((x) => x.value === tol)?.tol ?? 5;

  const resistance = (d1 * 10 + d2) * m;
  const delta = (resistance * t) / 100;
  const minV = resistance - delta;
  const maxV = resistance + delta;
  const valid = isFinite(resistance);

  return (
    <CalcShell
      inputsTitle="Bands"
      resultsTitle="Resistance"
      inputs={
        <>
          <BandSelect label="Band 1 (first digit)" value={b1} onChange={setB1} options={digitOptions} />
          <BandSelect label="Band 2 (second digit)" value={b2} onChange={setB2} options={digitOptions} />
          <BandSelect label="Multiplier" value={mult} onChange={setMult} options={multiplierBands} />
          <BandSelect label="Tolerance" value={tol} onChange={setTol} options={toleranceBands} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Resistance" value={formatOhms(resistance)} sub={`±${t}%`} />
            <ResultGrid cols={2}>
              <ResultStat label="Tolerance" value={`±${t}%`} />
              <ResultStat label="Nominal" value={formatOhms(resistance)} highlight />
              <ResultStat label="Minimum" value={formatOhms(minV)} />
              <ResultStat label="Maximum" value={formatOhms(maxV)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Resistance ${formatOhms(resistance)} ±${t}% (${formatOhms(minV)} – ${formatOhms(maxV)})` : ""}
      onReset={() => {
        setB1("brown");
        setB2("black");
        setMult("red");
        setTol("gold");
      }}
      formula={
        <p>
          <Formula>R = (d1·10 + d2) · multiplier</Formula>, tolerance range = R ± R·tol%.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>
                Digits = {d1}{d2} → {d1 * 10 + d2}
              </>,
              <>
                R = {d1 * 10 + d2} × {formatNumber(m, { maximumFractionDigits: 3 })} = {formatOhms(resistance)}
              </>,
              <>
                Range = {formatOhms(minV)} – {formatOhms(maxV)} (±{t}%)
              </>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
