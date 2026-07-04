"use client";
// GST calculator: add or remove GST at a chosen rate.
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
import { formatCurrency, CURRENCIES } from "@/lib/format";

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}));

const modeOptions = [
  { value: "add", label: "Add GST (exclusive)" },
  { value: "remove", label: "Remove GST (inclusive)" },
];

export default function GstCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState("add");
  const [currency, setCurrency] = useState("USD");

  const amt = parseFloat(amount) || 0;
  const valid = amt > 0 && rate >= 0;

  let base = 0;
  let gst = 0;
  let total = 0;
  if (mode === "add") {
    base = amt;
    gst = (amt * rate) / 100;
    total = amt + gst;
  } else {
    base = amt / (1 + rate / 100);
    gst = amt - base;
    total = amt;
  }

  return (
    <CalcShell
      inputsTitle="GST details"
      resultsTitle="Breakdown"
      inputs={
        <>
          <NumberField id="amount" label={mode === "add" ? "Base amount" : "Amount (incl. GST)"} value={amount} onChange={setAmount} min={0} unit={currency} />
          <SelectField label="Mode" value={mode} onChange={setMode} options={modeOptions} />
          <SliderField label="GST rate" value={rate} onChange={setRate} min={0} max={28} step={1} format={(v) => `${v}%`} />
          <SelectField
            label="Common rates"
            value={String(rate)}
            onChange={(v) => setRate(parseInt(v, 10))}
            options={[
              { value: "5", label: "5%" },
              { value: "12", label: "12%" },
              { value: "18", label: "18%" },
              { value: "28", label: "28%" },
            ]}
            placeholder="Pick a preset"
          />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label={mode === "add" ? "Total (incl. GST)" : "Base amount"} value={formatCurrency(mode === "add" ? total : base, currency)} sub={`at ${rate}% GST`} />
            <ResultGrid cols={2}>
              <ResultStat label="Base amount" value={formatCurrency(base, currency)} />
              <ResultStat label="GST amount" value={formatCurrency(gst, currency)} highlight />
              <ResultStat label="Total" value={formatCurrency(total, currency)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `GST ${rate}%: base ${formatCurrency(base, currency)}, GST ${formatCurrency(gst, currency)}, total ${formatCurrency(total, currency)}` : ""}
      onReset={() => {
        setAmount("");
        setRate(18);
        setMode("add");
      }}
      formula={
        <p>
          Add: <Formula>gst = amount·rate/100</Formula>. Remove: <Formula>base = amount / (1 + rate/100)</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={
              mode === "add"
                ? [
                    <>GST = {formatCurrency(amt, currency)} × {rate}% = {formatCurrency(gst, currency)}</>,
                    <>Total = {formatCurrency(amt, currency)} + {formatCurrency(gst, currency)} = {formatCurrency(total, currency)}</>,
                  ]
                : [
                    <>Base = {formatCurrency(amt, currency)} / (1 + {rate}%) = {formatCurrency(base, currency)}</>,
                    <>GST = {formatCurrency(amt, currency)} − {formatCurrency(base, currency)} = {formatCurrency(gst, currency)}</>,
                  ]
            }
          />
        ) : undefined
      }
    />
  );
}
