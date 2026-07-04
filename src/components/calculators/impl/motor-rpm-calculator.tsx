"use client";
// AC induction motor synchronous and actual RPM from frequency, poles and slip.
import { useState } from "react";
import {
  CalcShell,
  NumberField,
  SelectField,
  SliderField,
  ResultHero,
  ResultStat,
  ResultGrid,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import { formatNumber } from "@/lib/format";

const poleOptions = [
  { value: "2", label: "2 poles" },
  { value: "4", label: "4 poles" },
  { value: "6", label: "6 poles" },
  { value: "8", label: "8 poles" },
  { value: "12", label: "12 poles" },
];

export default function MotorRpmCalculator() {
  const [freq, setFreq] = useState("50");
  const [poles, setPoles] = useState("4");
  const [slip, setSlip] = useState(3);

  const f = parseFloat(freq);
  const p = parseInt(poles, 10);
  const valid = isFinite(f) && f > 0 && p > 0 && slip >= 0 && slip < 100;

  const sync = valid ? (120 * f) / p : 0;
  const actual = valid ? sync * (1 - slip / 100) : 0;
  const slipRpm = valid ? sync - actual : 0;

  return (
    <CalcShell
      inputsTitle="Motor parameters"
      resultsTitle="Speed"
      inputs={
        <>
          <NumberField id="mr-freq" label="Supply frequency" value={freq} onChange={setFreq} min={0} unit="Hz" />
          <SelectField label="Number of poles" value={poles} onChange={setPoles} options={poleOptions} />
          <SliderField label="Slip" value={slip} onChange={setSlip} min={0} max={20} step={0.5} format={(v) => `${v}%`} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Synchronous RPM" value={formatNumber(sync, { maximumFractionDigits: 1 })} sub={`${p} poles at ${formatNumber(f)} Hz`} />
            <ResultGrid cols={2}>
              <ResultStat label="Synchronous" value={`${formatNumber(sync, { maximumFractionDigits: 1 })} rpm`} />
              <ResultStat label="Actual (loaded)" value={`${formatNumber(actual, { maximumFractionDigits: 1 })} rpm`} highlight />
              <ResultStat label="Slip speed" value={`${formatNumber(slipRpm, { maximumFractionDigits: 1 })} rpm`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={
        valid
          ? `Synchronous ${formatNumber(sync, { maximumFractionDigits: 1 })} rpm, actual ${formatNumber(actual, { maximumFractionDigits: 1 })} rpm (slip ${slip}%)`
          : ""
      }
      onReset={() => {
        setFreq("50");
        setPoles("4");
        setSlip(3);
      }}
      formula={
        <p>
          <Formula>Nsync = 120·f / poles</Formula>, <Formula>Nactual = Nsync·(1 − slip/100)</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>
                Nsync = 120 × {formatNumber(f)} / {p} = {formatNumber(sync, { maximumFractionDigits: 1 })} rpm
              </>,
              <>
                Nactual = {formatNumber(sync, { maximumFractionDigits: 1 })} × (1 − {slip}%) ={" "}
                {formatNumber(actual, { maximumFractionDigits: 1 })} rpm
              </>,
              <>
                Slip speed = {formatNumber(sync, { maximumFractionDigits: 1 })} − {formatNumber(actual, { maximumFractionDigits: 1 })} ={" "}
                {formatNumber(slipRpm, { maximumFractionDigits: 1 })} rpm
              </>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
