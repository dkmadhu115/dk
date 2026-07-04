"use client";
// Salary calculator: derive take-home pay from CTC after PF, professional tax and income tax.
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

export default function SalaryCalculator() {
  const [ctc, setCtc] = useState("1200000");
  const [basicPct, setBasicPct] = useState("40");
  const [hraPct, setHraPct] = useState("50");
  const [profTax, setProfTax] = useState("2400");
  const [incomeTax, setIncomeTax] = useState("60000");
  const [currency, setCurrency] = useState("USD");

  const ctcVal = parseFloat(ctc) || 0;
  const bPct = parseFloat(basicPct) || 0;
  const hPct = parseFloat(hraPct) || 0;
  const pt = parseFloat(profTax) || 0;
  const it = parseFloat(incomeTax) || 0;
  const valid = ctcVal > 0;

  const basic = (ctcVal * bPct) / 100;
  const pf = basic * 0.12; // employee PF contribution
  const deductions = pf + pt + it;
  const netAnnual = ctcVal - deductions;
  const netMonthly = netAnnual / 12;
  const grossMonthly = ctcVal / 12;
  const hra = (basic * hPct) / 100;

  const pieData = [
    { name: "Take-home", value: netAnnual },
    { name: "PF", value: pf },
    { name: "Professional tax", value: pt },
    { name: "Income tax", value: it },
  ];

  return (
    <CalcShell
      inputsTitle="Compensation"
      resultsTitle="Take-home"
      note={<p>Estimate only. HRA and PF rules vary; income tax is a user-supplied estimate.</p>}
      inputs={
        <>
          <NumberField id="ctc" label="Annual CTC" value={ctc} onChange={setCtc} min={0} unit={currency} />
          <NumberField id="basic" label="Basic (% of CTC)" value={basicPct} onChange={setBasicPct} min={0} max={100} step="any" unit="%" />
          <NumberField id="hra" label="HRA (% of basic)" value={hraPct} onChange={setHraPct} min={0} max={100} step="any" unit="%" />
          <NumberField id="pt" label="Professional tax (annual)" value={profTax} onChange={setProfTax} min={0} unit={currency} />
          <NumberField id="it" label="Income tax (annual)" value={incomeTax} onChange={setIncomeTax} min={0} unit={currency} />
          <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Monthly take-home" value={formatCurrency(netMonthly, currency)} sub={`${formatCurrency(netAnnual, currency)} per year`} />
            <ResultGrid cols={2}>
              <ResultStat label="Gross monthly" value={formatCurrency(grossMonthly, currency)} />
              <ResultStat label="Total deductions" value={formatCurrency(deductions, currency)} highlight />
              <ResultStat label="PF (12% of basic)" value={formatCurrency(pf, currency)} />
              <ResultStat label="HRA" value={formatCurrency(hra, currency)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `Monthly take-home: ${formatCurrency(netMonthly, currency)} · Deductions: ${formatCurrency(deductions, currency)}/yr` : ""}
      onReset={() => {
        setCtc("");
        setBasicPct("40");
        setHraPct("50");
        setProfTax("2400");
        setIncomeTax("");
      }}
      formula={
        <p>
          <Formula>basic = CTC·basic%</Formula>, <Formula>PF = 12%·basic</Formula>, net = CTC − PF − prof.tax − income tax.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Basic = {formatCurrency(ctcVal, currency)} × {bPct}% = {formatCurrency(basic, currency)}</>,
              <>PF = 12% × basic = {formatCurrency(pf, currency)}</>,
              <>Deductions = PF + prof.tax + income tax = {formatCurrency(deductions, currency)}</>,
              <>Net annual = {formatCurrency(netAnnual, currency)} → {formatCurrency(netMonthly, currency)} / month</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Annual CTC split">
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
