"use client";
// TDEE calculator: total daily energy expenditure = Mifflin BMR × activity factor, with calorie targets.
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
import { formatNumber, round } from "@/lib/format";
import { BarChart, Bar, XAxis, YAxis, Cell, Tooltip } from "recharts";

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

const activityOptions = [
  { value: "1.2", label: "Sedentary (little/no exercise)" },
  { value: "1.375", label: "Light (1–3 days/week)" },
  { value: "1.55", label: "Moderate (3–5 days/week)" },
  { value: "1.725", label: "Active (6–7 days/week)" },
  { value: "1.9", label: "Very active (hard daily/physical job)" },
];

export default function TdeeCalculator() {
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [age, setAge] = useState("30");
  const [activity, setActivity] = useState("1.55");

  const w = parseFloat(weight) || 0;
  const h = parseFloat(height) || 0;
  const a = parseFloat(age) || 0;
  const factor = parseFloat(activity) || 1.2;
  const valid = w > 0 && h > 0 && a > 0;

  const male = gender === "male";
  const bmr = valid ? 10 * w + 6.25 * h - 5 * a + (male ? 5 : -161) : 0;
  const tdee = bmr * factor;
  const lose = tdee - 500;
  const gain = tdee + 500;

  const chartData = [
    { name: "Lose", value: round(lose, 0) },
    { name: "Maintain", value: round(tdee, 0) },
    { name: "Gain", value: round(gain, 0) },
  ];

  return (
    <CalcShell
      inputsTitle="Your details"
      resultsTitle="Daily energy needs"
      inputs={
        <>
          <SelectField label="Gender" value={gender} onChange={setGender} options={genderOptions} />
          <NumberField id="weight" label="Weight" value={weight} onChange={setWeight} min={0} unit="kg" />
          <NumberField id="height" label="Height" value={height} onChange={setHeight} min={0} unit="cm" />
          <NumberField id="age" label="Age" value={age} onChange={setAge} min={0} unit="yrs" />
          <SelectField label="Activity level" value={activity} onChange={setActivity} options={activityOptions} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="TDEE (maintenance)"
              value={`${formatNumber(tdee, { maximumFractionDigits: 0 })} kcal/day`}
              sub={`BMR ${formatNumber(bmr, { maximumFractionDigits: 0 })} × ${factor}`}
            />
            <ResultGrid cols={1}>
              <ResultStat label="Lose weight (−500)" value={`${formatNumber(lose, { maximumFractionDigits: 0 })} kcal`} />
              <ResultStat label="Maintain" value={`${formatNumber(tdee, { maximumFractionDigits: 0 })} kcal`} highlight />
              <ResultStat label="Gain weight (+500)" value={`${formatNumber(gain, { maximumFractionDigits: 0 })} kcal`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `TDEE: ${round(tdee, 0)} kcal/day · Lose ${round(lose, 0)} · Gain ${round(gain, 0)}` : ""}
      onReset={() => {
        setWeight("");
        setHeight("");
        setAge("");
      }}
      formula={
        <p>
          <Formula>TDEE = BMR × activity factor</Formula>, using the Mifflin-St Jeor BMR. Targets adjust
          maintenance by ±500 kcal (≈0.45 kg/week).
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>BMR = {formatNumber(bmr, { maximumFractionDigits: 0 })} kcal/day</>,
              <>TDEE = {formatNumber(bmr, { maximumFractionDigits: 0 })} × {factor} = {formatNumber(tdee, { maximumFractionDigits: 0 })} kcal/day</>,
              <>Lose = TDEE − 500 = {formatNumber(lose, { maximumFractionDigits: 0 })} kcal</>,
              <>Gain = TDEE + 500 = {formatNumber(gain, { maximumFractionDigits: 0 })} kcal</>,
            ]}
          />
        ) : undefined
      }
      chart={
        valid ? (
          <ChartContainer title="Calorie targets">
            <BarChart data={chartData}>
              <XAxis dataKey="name" fontSize={12} tick={{ fill: "var(--muted-foreground)" }} />
              <YAxis fontSize={12} tick={{ fill: "var(--muted-foreground)" }} />
              <Tooltip
                formatter={(v) => `${formatNumber(Number(v), { maximumFractionDigits: 0 })} kcal`}
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        ) : undefined
      }
      note="Estimates are a starting point. Adjust based on real-world weight trends over 2–3 weeks."
    />
  );
}
