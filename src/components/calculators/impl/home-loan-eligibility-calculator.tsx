"use client";
// Home loan eligibility: derive max EMI from income and FOIR, then the eligible loan amount.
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
import { formatCurrency, formatPercent, CURRENCIES } from "@/lib/format";

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}));

export default function HomeLoanEligibilityCalculator() {
  const [income, setIncome] = useState("120000");
  const [existing, setExisting] = useState("10000");
  const [foir, setFoir] = useState(50);
  const [rate, setRate] = useState("9");
  const [years, setYears] = useState("20");
  const [currency, setCurrency] = useState("USD");

  const inc = parseFloat(income) || 0;
  const ex = parseFloat(existing) || 0;
  const annual = parseFloat(rate) || 0;
  const y = parseFloat(years) || 0;

  const maxEmi = (inc * foir) / 100 - ex;
  const r = annual / 12 / 100;
  const n = y * 12;
  const factor = Math.pow(1 + r, n);
  const valid = inc > 0 && annual > 0 && y > 0 && maxEmi > 0;
  const eligibleLoan = valid ? (maxEmi * (factor - 1)) / (r * factor) : 0;

  return (
    <CalcShell
      inputsTitle="Your finances"
      resultsTitle="Eligibility"
      inputs={
        <>
          <NumberField id="income" label="Monthly income" value={income} onChange={setIncome} min={0} unit={currency} />
          <NumberField id="existing" label="Existing monthly EMIs" value={existing} onChange={setExisting} min={0} unit={currency} />
          <SliderField label="FOIR" value={foir} onChange={setFoir} min={20} max={70} step={1} format={(v) => `${v}%`} />
          <NumberField id="rate" label="Interest rate" value={rate} onChange={setRate} min={0} step="any" unit="%" />
          <NumberField id="years" label="Tenure" value={years} onChange={setYears} min={0} unit="yrs" />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Eligible loan amount" value={formatCurrency(eligibleLoan, currency)} sub={`at ${annual}% for ${y} years`} />
            <ResultGrid cols={2}>
              <ResultStat label="Max affordable EMI" value={formatCurrency(maxEmi, currency)} highlight />
              <ResultStat label="FOIR applied" value={formatPercent(foir)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Enter income and rate. Existing EMIs must be below your FOIR limit.</ResultPlaceholder>
        )
      }
      resultText={valid ? `Eligible loan: ${formatCurrency(eligibleLoan, currency)} · Max EMI: ${formatCurrency(maxEmi, currency)}` : ""}
      onReset={() => {
        setIncome("");
        setExisting("");
        setFoir(50);
        setRate("");
        setYears("");
      }}
      formula={
        <p>
          <Formula>maxEMI = income·FOIR/100 − existing</Formula>, then{" "}
          <Formula>loan = maxEMI·((1+r)^n − 1) / (r·(1+r)^n)</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Max EMI = {formatCurrency(inc, currency)} × {foir}% − {formatCurrency(ex, currency)} = {formatCurrency(maxEmi, currency)}</>,
              <>Monthly rate r = {(r * 100).toFixed(4)}%, months n = {n}</>,
              <>Eligible loan = {formatCurrency(eligibleLoan, currency)}</>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
