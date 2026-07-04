"use client";
// Recommended copper AWG wire size from a simplified ampacity table.
import { useState } from "react";
import {
  CalcShell,
  NumberField,
  ResultHero,
  ResultStat,
  ResultGrid,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import { formatNumber } from "@/lib/format";

const AWG_TABLE: { awg: string; amps: number }[] = [
  { awg: "14", amps: 15 },
  { awg: "12", amps: 20 },
  { awg: "10", amps: 30 },
  { awg: "8", amps: 40 },
  { awg: "6", amps: 55 },
  { awg: "4", amps: 70 },
  { awg: "2", amps: 95 },
  { awg: "1/0", amps: 125 },
  { awg: "2/0", amps: 145 },
  { awg: "4/0", amps: 195 },
];

export default function WireSizeCalculator() {
  const [current, setCurrent] = useState("25");

  const I = parseFloat(current);
  const valid = isFinite(I) && I > 0;

  const pick = valid ? AWG_TABLE.find((row) => row.amps >= I) : undefined;
  const tooLarge = valid && !pick;

  return (
    <CalcShell
      inputsTitle="Load"
      resultsTitle="Recommended wire"
      inputs={
        <>
          <NumberField id="ws-cur" label="Current / load" value={current} onChange={setCurrent} min={0} unit="A" />
        </>
      }
      results={
        valid ? (
          pick ? (
            <>
              <ResultHero label="Recommended AWG" value={pick.awg} sub={`rated ${pick.amps} A`} />
              <ResultGrid cols={2}>
                <ResultStat label="Copper AWG" value={pick.awg} highlight />
                <ResultStat label="Rated ampacity" value={`${pick.amps} A`} />
                <ResultStat label="Your load" value={`${formatNumber(I)} A`} />
                <ResultStat label="Headroom" value={`${formatNumber(pick.amps - I, { maximumFractionDigits: 1 })} A`} />
              </ResultGrid>
            </>
          ) : (
            <ResultPlaceholder>
              Load exceeds the largest listed size (4/0 = 195 A). Consult a licensed electrician.
            </ResultPlaceholder>
          )
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={
        pick
          ? `For ${formatNumber(I)} A use copper ${pick.awg} AWG (rated ${pick.amps} A)`
          : tooLarge
            ? "Load exceeds 4/0 AWG (195 A)"
            : ""
      }
      onReset={() => setCurrent("25")}
      note="Simplified guide only — actual NEC sizing varies with insulation, temperature, bundling and run length."
      formula={
        <p>
          <Formula>Pick smallest AWG where rated ampacity ≥ load current.</Formula>
        </p>
      }
      steps={
        pick ? (
          <Steps
            items={[
              <>Load current = {formatNumber(I)} A</>,
              <>
                First row with amps ≥ {formatNumber(I)} A → {pick.awg} AWG (rated {pick.amps} A)
              </>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
