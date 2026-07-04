"use client";
// Compound interest calculator with selectable compounding frequency and yearly growth chart.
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
  ChartContainer,
} from "@/components/calculators/shared";
import { formatCurrency, CURRENCIES } from "@/lib/format";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}));

const freqOptions = [
  { value: "1", label: "Annually" },
  { value: "2", label: "Semi-annually" },
  { value: "4", label: "Quarterly" },
  { value: "12", label: "Monthly" },
  { value: "365", label: "Daily" },
];

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("10");
  const [freq, setFreq] = useState("12");
  const [currency, setCurrency] = useState("USD");

  const P = parseFloat(principal) || 0;
  const annual = parseFloat(rate) || 0;
  const t = parseFloat(years) || 0;
  const nFreq = parseInt(freq, 10) || 1;
  const valid = P > 0 && annual > 0 && t > 0;

  const r = annual / 100;
  const amount = valid ? P * Math.pow(1 + r / nFreq, nFreq * t) : 0;
  const interest = amount - P;

  const chartData = Array.from({ length: Math.ceil(t) }, (_, idx) => {
    const yr = idx + 1;
    return { year: yr, value: Math.round(P * Math.pow(1 + r / nFreq, nFreq * yr)) };
  });

  return (
    <CalcShell
      inputsTitle="Deposit details"
      resultsTitle="Maturity"
      inputs={
        <>
          <NumberField id="principal" label="Principal" value={principal} onChange={setPrincipal} min={0} unit={currency} />
          <NumberField id="rate" label="Annual rate" value={rate} onChange={setRate} min={0} step="any" unit="%" />
          <NumberField id="years" label="Years" value={years} onChange={setYears} min={0} unit="yrs" />
          <SelectField label="Compounding" value={freq} onChange={setFreq} options={freqOptions} />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Maturity amount" value={formatCurrency(amount, currency)} sub={`in ${t} years`} />
            <ResultGrid cols={2}>
              <ResultStat label="Principal" value={formatCurrency(P, currency)} />
              <ResultStat label="Interest earned" value={formatCurrency(interest, currency)} highlight />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Maturity: ${formatCurrency(amount, currency)} · Interest: ${formatCurrency(interest, currency)}` : ""}
      onReset={() => {
        setPrincipal("");
        setRate("");
        setYears("");
      }}
      formula={
        <p>
          Uses <Formula>A = P(1 + r/n)^(n·t)</Formula> where n is the number of compounding periods per year.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Rate r = {annual}% = {r}</>,
              <>Periods per year n = {nFreq}</>,
              <>Total periods = {nFreq} × {t} = {nFreq * t}</>,
              <>A = {formatCurrency(amount, currency)}</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Growth per year">
            <LineChart data={chartData}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} width={60} />
              <Tooltip
                formatter={(v) => formatCurrency(Number(v), currency)}
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
              />
              <Line type="monotone" dataKey="value" stroke="var(--chart-1)" strokeWidth={2} dot={false} />
            </LineChart>
          </ChartContainer>
        ) : undefined
      }
    />
  );
}
