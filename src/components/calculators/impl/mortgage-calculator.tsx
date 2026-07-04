"use client";
// Mortgage calculator: monthly P&I plus property tax and insurance = total monthly payment.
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

export default function MortgageCalculator() {
  const [price, setPrice] = useState("400000");
  const [down, setDown] = useState("80000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("30");
  const [taxPct, setTaxPct] = useState("1.1");
  const [insurance, setInsurance] = useState("1200");
  const [currency, setCurrency] = useState("USD");

  const priceVal = parseFloat(price) || 0;
  const downVal = parseFloat(down) || 0;
  const annual = parseFloat(rate) || 0;
  const y = parseFloat(years) || 0;
  const tax = parseFloat(taxPct) || 0;
  const ins = parseFloat(insurance) || 0;

  const loan = priceVal - downVal;
  const r = annual / 12 / 100;
  const n = y * 12;
  const factor = Math.pow(1 + r, n);
  const valid = loan > 0 && annual > 0 && y > 0;

  const pi = valid ? (loan * r * factor) / (factor - 1) : 0;
  const monthlyTax = (priceVal * tax) / 100 / 12;
  const monthlyIns = ins / 12;
  const totalMonthly = pi + monthlyTax + monthlyIns;

  const pieData = [
    { name: "Principal & interest", value: pi },
    { name: "Property tax", value: monthlyTax },
    { name: "Insurance", value: monthlyIns },
  ];

  return (
    <CalcShell
      inputsTitle="Home & financing"
      resultsTitle="Monthly payment"
      inputs={
        <>
          <NumberField id="price" label="Home price" value={price} onChange={setPrice} min={0} unit={currency} />
          <NumberField id="down" label="Down payment" value={down} onChange={setDown} min={0} unit={currency} />
          <NumberField id="rate" label="Annual interest rate" value={rate} onChange={setRate} min={0} step="any" unit="%" />
          <NumberField id="years" label="Term" value={years} onChange={setYears} min={0} unit="yrs" />
          <NumberField id="tax" label="Annual property tax" value={taxPct} onChange={setTaxPct} min={0} step="any" unit="%" />
          <NumberField id="insurance" label="Annual home insurance" value={insurance} onChange={setInsurance} min={0} unit={currency} />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Total monthly payment" value={formatCurrency(totalMonthly, currency)} sub={`on ${formatCurrency(loan, currency)} loan`} />
            <ResultGrid cols={2}>
              <ResultStat label="Principal & interest" value={formatCurrency(pi, currency)} highlight />
              <ResultStat label="Property tax" value={formatCurrency(monthlyTax, currency)} />
              <ResultStat label="Insurance" value={formatCurrency(monthlyIns, currency)} />
              <ResultStat label="Loan amount" value={formatCurrency(loan, currency)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Enter a home price above the down payment.</ResultPlaceholder>
        )
      }
      resultText={valid ? `Total monthly: ${formatCurrency(totalMonthly, currency)} (P&I ${formatCurrency(pi, currency)})` : ""}
      onReset={() => {
        setPrice("");
        setDown("");
        setRate("");
        setYears("");
        setTaxPct("");
        setInsurance("");
      }}
      formula={
        <p>
          Monthly = <Formula>P&amp;I (EMI on price−down)</Formula> + monthly tax + monthly insurance.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Loan = {formatCurrency(priceVal, currency)} − {formatCurrency(downVal, currency)} = {formatCurrency(loan, currency)}</>,
              <>Principal &amp; interest = {formatCurrency(pi, currency)} / month</>,
              <>Tax = {formatCurrency(monthlyTax, currency)}, insurance = {formatCurrency(monthlyIns, currency)} / month</>,
              <>Total = {formatCurrency(totalMonthly, currency)} / month</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Monthly breakdown">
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
