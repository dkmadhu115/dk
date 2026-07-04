"use client";
// Income tax calculator using an illustrative progressive slab structure.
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
import { formatCurrency, formatPercent, CURRENCIES } from "@/lib/format";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} — ${c.name}`,
}));

// Illustrative progressive slabs only — not tied to any real jurisdiction.
const SLABS: { upto: number; rate: number }[] = [
  { upto: 10000, rate: 0 },
  { upto: 40000, rate: 10 },
  { upto: 85000, rate: 22 },
  { upto: Infinity, rate: 32 },
];

export default function TaxCalculator() {
  const [income, setIncome] = useState("90000");
  const [deduction, setDeduction] = useState("13000");
  const [currency, setCurrency] = useState("USD");

  const inc = parseFloat(income) || 0;
  const ded = parseFloat(deduction) || 0;
  const taxable = Math.max(inc - ded, 0);
  const valid = inc > 0;

  let remaining = taxable;
  let lower = 0;
  let totalTax = 0;
  const slabTax: { slab: string; tax: number }[] = [];
  for (const s of SLABS) {
    if (remaining <= 0) break;
    const band = Math.min(remaining, s.upto - lower);
    const t = (band * s.rate) / 100;
    totalTax += t;
    slabTax.push({
      slab: `${s.rate}%`,
      tax: Math.round(t),
    });
    remaining -= band;
    lower = s.upto;
  }

  const effectiveRate = taxable > 0 ? (totalTax / taxable) * 100 : 0;
  const takeHome = inc - totalTax;

  return (
    <CalcShell
      inputsTitle="Income"
      resultsTitle="Tax estimate"
      note={<p>Slabs are illustrative and do not reflect any specific tax jurisdiction.</p>}
      inputs={
        <>
          <NumberField id="income" label="Annual taxable income" value={income} onChange={setIncome} min={0} unit={currency} />
          <NumberField id="deduction" label="Standard deduction" value={deduction} onChange={setDeduction} min={0} unit={currency} />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Total tax" value={formatCurrency(totalTax, currency)} sub={`on ${formatCurrency(taxable, currency)} taxable`} />
            <ResultGrid cols={2}>
              <ResultStat label="Effective rate" value={formatPercent(effectiveRate)} highlight />
              <ResultStat label="Net income" value={formatCurrency(takeHome, currency)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Tax: ${formatCurrency(totalTax, currency)} · Effective rate: ${formatPercent(effectiveRate)}` : ""}
      onReset={() => {
        setIncome("");
        setDeduction("");
      }}
      formula={
        <p>
          Taxable = income − deduction, taxed progressively per slab. <Formula>tax = Σ band·rate</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Taxable income = {formatCurrency(inc, currency)} − {formatCurrency(ded, currency)} = {formatCurrency(taxable, currency)}</>,
              <>Tax computed slab-by-slab = {formatCurrency(totalTax, currency)}</>,
              <>Effective rate = tax / taxable = {formatPercent(effectiveRate)}</>,
              <>Take-home = {formatCurrency(takeHome, currency)}</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid && slabTax.length > 0 ? (
          <ChartContainer title="Tax per slab">
            <BarChart data={slabTax}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="slab" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
              <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} width={60} />
              <Tooltip
                formatter={(v) => formatCurrency(Number(v), currency)}
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="tax" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        ) : undefined
      }
    />
  );
}
