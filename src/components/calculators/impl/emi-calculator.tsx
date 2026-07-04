"use client";
// EMI calculator: monthly instalment for a loan, with principal vs interest breakdown.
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
import { formatCurrency, formatNumber, CURRENCIES } from "@/lib/format";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}));

export default function EmiCalculator() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("9");
  const [years, setYears] = useState("10");
  const [currency, setCurrency] = useState("USD");

  const P = parseFloat(amount) || 0;
  const annual = parseFloat(rate) || 0;
  const y = parseFloat(years) || 0;
  const valid = P > 0 && annual > 0 && y > 0;

  const r = annual / 12 / 100;
  const n = y * 12;
  const factor = Math.pow(1 + r, n);
  const emi = valid ? (P * r * factor) / (factor - 1) : 0;
  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  const pieData = [
    { name: "Principal", value: P },
    { name: "Interest", value: totalInterest },
  ];

  return (
    <CalcShell
      inputsTitle="Loan details"
      resultsTitle="Your EMI"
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
            <ResultHero label="Monthly EMI" value={formatCurrency(emi, currency)} sub={`over ${n} months`} />
            <ResultGrid cols={2}>
              <ResultStat label="Principal" value={formatCurrency(P, currency)} />
              <ResultStat label="Total interest" value={formatCurrency(totalInterest, currency)} highlight />
              <ResultStat label="Total payment" value={formatCurrency(totalPayment, currency)} />
              <ResultStat label="Interest / principal" value={`${formatNumber((totalInterest / P) * 100)}%`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `EMI: ${formatCurrency(emi, currency)} · Total interest: ${formatCurrency(totalInterest, currency)}` : ""}
      onReset={() => {
        setAmount("");
        setRate("");
        setYears("");
      }}
      formula={
        <p>
          Uses <Formula>EMI = P·r·(1+r)^n / ((1+r)^n − 1)</Formula> where r is the monthly rate and n is the number of months.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Monthly rate r = {annual}% / 12 / 100 = {formatNumber(r, { maximumFractionDigits: 6 })}</>,
              <>Months n = {y} × 12 = {n}</>,
              <>(1+r)^n = {formatNumber(factor, { maximumFractionDigits: 4 })}</>,
              <>EMI = {formatCurrency(emi, currency)}</>,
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
