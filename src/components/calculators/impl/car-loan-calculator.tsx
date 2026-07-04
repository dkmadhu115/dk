"use client";
// Car loan calculator: EMI on financed amount after down payment.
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

export default function CarLoanCalculator() {
  const [price, setPrice] = useState("30000");
  const [down, setDown] = useState("5000");
  const [rate, setRate] = useState("8");
  const [years, setYears] = useState("5");
  const [currency, setCurrency] = useState("USD");

  const priceVal = parseFloat(price) || 0;
  const downVal = parseFloat(down) || 0;
  const annual = parseFloat(rate) || 0;
  const y = parseFloat(years) || 0;

  const loan = priceVal - downVal;
  const r = annual / 12 / 100;
  const n = y * 12;
  const factor = Math.pow(1 + r, n);
  const valid = loan > 0 && annual > 0 && y > 0;
  const emi = valid ? (loan * r * factor) / (factor - 1) : 0;
  const totalCost = emi * n;
  const totalInterest = totalCost - loan;

  const pieData = [
    { name: "Loan principal", value: loan },
    { name: "Interest", value: totalInterest },
  ];

  return (
    <CalcShell
      inputsTitle="Vehicle & finance"
      resultsTitle="Repayment"
      inputs={
        <>
          <NumberField id="price" label="Car price" value={price} onChange={setPrice} min={0} unit={currency} />
          <NumberField id="down" label="Down payment" value={down} onChange={setDown} min={0} unit={currency} />
          <NumberField id="rate" label="Annual interest rate" value={rate} onChange={setRate} min={0} step="any" unit="%" />
          <NumberField id="years" label="Tenure" value={years} onChange={setYears} min={0} unit="yrs" />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Monthly EMI" value={formatCurrency(emi, currency)} sub={`on ${formatCurrency(loan, currency)} financed`} />
            <ResultGrid cols={2}>
              <ResultStat label="Loan amount" value={formatCurrency(loan, currency)} />
              <ResultStat label="Total interest" value={formatCurrency(totalInterest, currency)} highlight />
              <ResultStat label="Total cost" value={formatCurrency(totalCost, currency)} />
              <ResultStat label="Down payment" value={formatCurrency(downVal, currency)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Enter a price above the down payment.</ResultPlaceholder>
        )
      }
      resultText={valid ? `Car EMI: ${formatCurrency(emi, currency)} · Total cost: ${formatCurrency(totalCost, currency)}` : ""}
      onReset={() => {
        setPrice("");
        setDown("");
        setRate("");
        setYears("");
      }}
      formula={
        <p>
          Loan = price − down payment, then <Formula>EMI = P·r·(1+r)^n / ((1+r)^n − 1)</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Loan = {formatCurrency(priceVal, currency)} − {formatCurrency(downVal, currency)} = {formatCurrency(loan, currency)}</>,
              <>Monthly rate r = {(r * 100).toFixed(4)}%, months n = {n}</>,
              <>EMI = {formatCurrency(emi, currency)}</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Loan vs interest">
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
