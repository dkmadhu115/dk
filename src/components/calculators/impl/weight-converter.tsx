"use client";
// Weight / mass converter (base unit: gram) using a factor map plus a full conversion table.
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
} from "@/components/calculators/shared";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import { formatNumber } from "@/lib/format";

// factor = number of base units (grams) in 1 of this unit.
const UNITS: Record<string, { label: string; factor: number }> = {
  mg: { label: "Milligram (mg)", factor: 0.001 },
  g: { label: "Gram (g)", factor: 1 },
  kg: { label: "Kilogram (kg)", factor: 1000 },
  t: { label: "Tonne (t)", factor: 1e6 },
  oz: { label: "Ounce (oz)", factor: 28.3495 },
  lb: { label: "Pound (lb)", factor: 453.592 },
  st: { label: "Stone (st)", factor: 6350.29 },
};

const options = Object.entries(UNITS).map(([value, u]) => ({ value, label: u.label }));

export default function WeightConverter() {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("kg");
  const [to, setTo] = useState("lb");

  const num = parseFloat(value);
  const valid = value.trim() !== "" && !Number.isNaN(num);
  const base = valid ? num * UNITS[from].factor : 0;
  const result = base / UNITS[to].factor;

  function swap() {
    setFrom(to);
    setTo(from);
  }

  return (
    <CalcShell
      layout="split"
      inputsTitle="Convert"
      resultsTitle="Result"
      note={<p>Ounce, pound and stone use avoirdupois definitions relative to the gram.</p>}
      inputs={
        <>
          <NumberField id="value" label="Value" value={value} onChange={setValue} />
          <SelectField label="From" value={from} onChange={setFrom} options={options} />
          <div className="flex justify-center">
            <Button type="button" variant="outline" size="sm" onClick={swap} className="gap-1.5">
              <Icon name="ArrowLeftRight" className="size-4" />
              Swap
            </Button>
          </div>
          <SelectField label="To" value={to} onChange={setTo} options={options} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label={`${formatNumber(num, { maximumFractionDigits: 6 })} ${from} equals`}
              value={`${formatNumber(result, { maximumFractionDigits: 6 })} ${to}`}
            />
            <ResultGrid cols={2}>
              {Object.entries(UNITS).map(([key, u]) => (
                <ResultStat
                  key={key}
                  label={u.label}
                  value={formatNumber(base / u.factor, { maximumFractionDigits: 6 })}
                  highlight={key === to}
                />
              ))}
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={
        valid
          ? `${formatNumber(num, { maximumFractionDigits: 6 })} ${from} = ${formatNumber(result, { maximumFractionDigits: 6 })} ${to}`
          : ""
      }
      onReset={() => {
        setValue("1");
        setFrom("kg");
        setTo("lb");
      }}
      formula={
        <p>
          <Formula>result = value × fromFactor ÷ toFactor</Formula>, where each factor is the number of
          grams in one unit.
        </p>
      }
    />
  );
}
