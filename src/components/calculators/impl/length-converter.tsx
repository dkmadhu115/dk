"use client";
// Length converter (base unit: metre) using a factor map plus a full conversion table.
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

// factor = number of base units (metres) in 1 of this unit.
const UNITS: Record<string, { label: string; factor: number }> = {
  mm: { label: "Millimetre (mm)", factor: 0.001 },
  cm: { label: "Centimetre (cm)", factor: 0.01 },
  m: { label: "Metre (m)", factor: 1 },
  km: { label: "Kilometre (km)", factor: 1000 },
  in: { label: "Inch (in)", factor: 0.0254 },
  ft: { label: "Foot (ft)", factor: 0.3048 },
  yd: { label: "Yard (yd)", factor: 0.9144 },
  mi: { label: "Mile (mi)", factor: 1609.344 },
  nmi: { label: "Nautical mile (nmi)", factor: 1852 },
};

const options = Object.entries(UNITS).map(([value, u]) => ({ value, label: u.label }));

export default function LengthConverter() {
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("m");
  const [to, setTo] = useState("ft");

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
      note={<p>Conversions use standard SI and imperial factors relative to the metre.</p>}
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
        setFrom("m");
        setTo("ft");
      }}
      formula={
        <p>
          <Formula>result = value × fromFactor ÷ toFactor</Formula>, where each factor is the number of
          metres in one unit.
        </p>
      }
    />
  );
}
