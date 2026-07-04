"use client";
// SIP calculator: future value of a monthly investment with year-by-year growth chart.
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
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}));

export default function SipCalculator() {
  const [monthly, setMonthly] = useState("10000");
  const [rate, setRate] = useState("12");
  const [years, setYears] = useState("15");
  const [currency, setCurrency] = useState("USD");

  const P = parseFloat(monthly) || 0;
  const annual = parseFloat(rate) || 0;
  const y = parseFloat(years) || 0;
  const valid = P > 0 && annual > 0 && y > 0;

  const i = annual / 12 / 100;
  const n = y * 12;
  const fv = valid ? P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : 0;
  const invested = P * n;
  const returns = fv - invested;

  const chartData = Array.from({ length: y }, (_, idx) => {
    const months = (idx + 1) * 12;
    const value = P * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
    return { year: idx + 1, value: Math.round(value), invested: P * months };
  });

  return (
    <CalcShell
      inputsTitle="Investment plan"
      resultsTitle="Projected value"
      inputs={
        <>
          <NumberField id="monthly" label="Monthly investment" value={monthly} onChange={setMonthly} min={0} unit={currency} />
          <NumberField id="rate" label="Expected annual return" value={rate} onChange={setRate} min={0} step="any" unit="%" />
          <NumberField id="years" label="Duration" value={years} onChange={setYears} min={0} unit="yrs" />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Future value" value={formatCurrency(fv, currency)} sub={`after ${y} years`} />
            <ResultGrid cols={2}>
              <ResultStat label="Total invested" value={formatCurrency(invested, currency)} />
              <ResultStat label="Estimated returns" value={formatCurrency(returns, currency)} highlight />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `SIP future value: ${formatCurrency(fv, currency)} (invested ${formatCurrency(invested, currency)})` : ""}
      onReset={() => {
        setMonthly("");
        setRate("");
        setYears("");
      }}
      formula={
        <p>
          Uses <Formula>FV = P·((1+i)^n − 1)/i·(1+i)</Formula> where i is the monthly return and n is the number of months.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Monthly return i = {annual}% / 12 = {(i * 100).toFixed(4)}%</>,
              <>Months n = {y} × 12 = {n}</>,
              <>Total invested = {formatCurrency(invested, currency)}</>,
              <>Future value = {formatCurrency(fv, currency)}</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Value growth per year">
            <AreaChart data={chartData}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} width={60} />
              <Tooltip
                formatter={(v) => formatCurrency(Number(v), currency)}
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
              />
              <Area type="monotone" dataKey="value" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.2} />
            </AreaChart>
          </ChartContainer>
        ) : undefined
      }
    />
  );
}
