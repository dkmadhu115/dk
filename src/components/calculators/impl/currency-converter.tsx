"use client";
// Currency converter with editable exchange rate seeded from USD-relative reference rates.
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
import { formatNumber, CURRENCIES } from "@/lib/format";

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}));

// USD-relative reference rates (illustrative snapshot).
const RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83,
  JPY: 157,
  AUD: 1.52,
  CAD: 1.37,
  CNY: 7.24,
  SGD: 1.35,
  AED: 3.67,
};

function refRate(from: string, to: string): number {
  return RATES[to] / RATES[from];
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [rate, setRate] = useState(String(refRate("USD", "EUR")));

  const amt = parseFloat(amount) || 0;
  const rateVal = parseFloat(rate) || 0;
  const valid = amt > 0 && rateVal > 0;
  const converted = amt * rateVal;

  function syncPair(nextFrom: string, nextTo: string) {
    setFrom(nextFrom);
    setTo(nextTo);
    setRate(String(refRate(nextFrom, nextTo)));
  }

  return (
    <CalcShell
      layout="split"
      inputsTitle="Convert"
      resultsTitle="Result"
      note={<p>Exchange rates are an illustrative snapshot. Edit the rate for live figures.</p>}
      inputs={
        <>
          <NumberField id="amount" label="Amount" value={amount} onChange={setAmount} min={0} unit={from} />
          <SelectField label="From" value={from} onChange={(v) => syncPair(v, to)} options={currencyOptions} />
          <SelectField label="To" value={to} onChange={(v) => syncPair(from, v)} options={currencyOptions} />
          <NumberField
            id="rate"
            label="Exchange rate"
            value={rate}
            onChange={setRate}
            min={0}
            step="any"
            hint={`1 ${from} = ${to}`}
          />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label={`${formatNumber(amt)} ${from} equals`}
              value={`${formatNumber(converted)} ${to}`}
            />
            <ResultGrid cols={2}>
              <ResultStat label={`1 ${from}`} value={`${formatNumber(rateVal, { maximumFractionDigits: 4 })} ${to}`} highlight />
              <ResultStat label={`1 ${to}`} value={`${formatNumber(1 / rateVal, { maximumFractionDigits: 4 })} ${from}`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `${formatNumber(amt)} ${from} = ${formatNumber(converted)} ${to} (rate ${formatNumber(rateVal, { maximumFractionDigits: 4 })})` : ""}
      onReset={() => {
        setAmount("");
        syncPair("USD", "EUR");
      }}
      formula={
        <p>
          <Formula>converted = amount × rate</Formula>, where rate = destination / source reference value.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Rate 1 {from} = {formatNumber(rateVal, { maximumFractionDigits: 4 })} {to}</>,
              <>Converted = {formatNumber(amt)} × {formatNumber(rateVal, { maximumFractionDigits: 4 })} = {formatNumber(converted)} {to}</>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
