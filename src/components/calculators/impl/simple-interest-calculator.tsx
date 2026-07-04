"use client";
// Simple interest calculator: SI = P·r·t/100 with total amount.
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
  CHART_COLORS,
} from "@/components/calculators/shared";
import { formatCurrency, CURRENCIES } from "@/lib/format";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}));

export default function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("5");
  const [currency, setCurrency] = useState("USD");

  const P = parseFloat(principal) || 0;
  const r = parseFloat(rate) || 0;
  const t = parseFloat(years) || 0;
  const valid = P > 0 && r > 0 && t > 0;

  const interest = valid ? (P * r * t) / 100 : 0;
  const amount = P + interest;

  const pieData = [
    { name: "Principal", value: P },
    { name: "Interest", value: interest },
  ];

  return (
    <CalcShell
      inputsTitle="Deposit details"
      resultsTitle="Result"
      inputs={
        <>
          <NumberField id="principal" label="Principal" value={principal} onChange={setPrincipal} min={0} unit={currency} />
          <NumberField id="rate" label="Annual rate" value={rate} onChange={setRate} min={0} step="any" unit="%" />
          <NumberField id="years" label="Years" value={years} onChange={setYears} min={0} unit="yrs" />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Total amount" value={formatCurrency(amount, currency)} sub={`after ${t} years`} />
            <ResultGrid cols={2}>
              <ResultStat label="Principal" value={formatCurrency(P, currency)} />
              <ResultStat label="Interest" value={formatCurrency(interest, currency)} highlight />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Simple interest: ${formatCurrency(interest, currency)} · Total: ${formatCurrency(amount, currency)}` : ""}
      onReset={() => {
        setPrincipal("");
        setRate("");
        setYears("");
      }}
      formula={
        <p>
          Uses <Formula>SI = P·r·t / 100</Formula> and <Formula>A = P + SI</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>SI = {P} × {r} × {t} / 100</>,
              <>SI = {formatCurrency(interest, currency)}</>,
              <>A = {formatCurrency(P, currency)} + {formatCurrency(interest, currency)} = {formatCurrency(amount, currency)}</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Principal vs interest">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => formatCurrency(Number(v), currency)}
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
              />
              <Legend />
            </PieChart>
          </ChartContainer>
        ) : undefined
      }
    />
  );
}
