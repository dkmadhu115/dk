"use client";
// Generic loan calculator: monthly payment, total interest and total cost.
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

export default function LoanCalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [years, setYears] = useState("5");
  const [currency, setCurrency] = useState("USD");

  const P = parseFloat(amount) || 0;
  const annual = parseFloat(rate) || 0;
  const y = parseFloat(years) || 0;
  const valid = P > 0 && annual > 0 && y > 0;

  const r = annual / 12 / 100;
  const n = y * 12;
  const factor = Math.pow(1 + r, n);
  const monthly = valid ? (P * r * factor) / (factor - 1) : 0;
  const totalCost = monthly * n;
  const totalInterest = totalCost - P;

  const pieData = [
    { name: "Principal", value: P },
    { name: "Interest", value: totalInterest },
  ];

  return (
    <CalcShell
      inputsTitle="Loan details"
      resultsTitle="Repayment"
      inputs={
        <>
          <NumberField id="amount" label="Loan amount" value={amount} onChange={setAmount} min={0} unit={currency} />
          <NumberField id="rate" label="Annual interest rate" value={rate} onChange={setRate} min={0} step="any" unit="%" />
          <NumberField id="years" label="Tenure" value={years} onChange={setYears} min={0} unit="yrs" />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Monthly payment" value={formatCurrency(monthly, currency)} sub={`over ${n} months`} />
            <ResultGrid cols={2}>
              <ResultStat label="Total interest" value={formatCurrency(totalInterest, currency)} highlight />
              <ResultStat label="Total cost" value={formatCurrency(totalCost, currency)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Monthly payment: ${formatCurrency(monthly, currency)} · Total cost: ${formatCurrency(totalCost, currency)}` : ""}
      onReset={() => {
        setAmount("");
        setRate("");
        setYears("");
      }}
      formula={
        <p>
          Uses <Formula>M = P·r·(1+r)^n / ((1+r)^n − 1)</Formula> with monthly rate r and n months.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Monthly rate r = {annual}% / 12 = {(r * 100).toFixed(4)}%</>,
              <>Months n = {y} × 12 = {n}</>,
              <>Monthly payment = {formatCurrency(monthly, currency)}</>,
              <>Total interest = {formatCurrency(totalInterest, currency)}</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Cost breakdown">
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
