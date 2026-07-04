"use client";
// BMR calculator: basal metabolic rate via the Mifflin-St Jeor equation.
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
} from "@/components/calculators/shared";
import { formatNumber, round } from "@/lib/format";

const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

export default function BmrCalculator() {
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("175");
  const [age, setAge] = useState("30");

  const w = parseFloat(weight) || 0;
  const h = parseFloat(height) || 0;
  const a = parseFloat(age) || 0;
  const valid = w > 0 && h > 0 && a > 0;

  const male = gender === "male";
  const bmr = valid ? 10 * w + 6.25 * h - 5 * a + (male ? 5 : -161) : 0;

  return (
    <CalcShell
      inputsTitle="Your details"
      resultsTitle="Basal metabolic rate"
      inputs={
        <>
          <SelectField label="Gender" value={gender} onChange={setGender} options={genderOptions} />
          <NumberField id="weight" label="Weight" value={weight} onChange={setWeight} min={0} unit="kg" />
          <NumberField id="height" label="Height" value={height} onChange={setHeight} min={0} unit="cm" />
          <NumberField id="age" label="Age" value={age} onChange={setAge} min={0} unit="yrs" />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="BMR"
              value={`${formatNumber(bmr, { maximumFractionDigits: 0 })} kcal/day`}
              sub="calories burned at complete rest"
            />
            <ResultGrid cols={2}>
              <ResultStat label="Per hour" value={`${formatNumber(bmr / 24, { maximumFractionDigits: 0 })} kcal`} />
              <ResultStat label="Weekly" value={`${formatNumber(bmr * 7, { maximumFractionDigits: 0 })} kcal`} highlight />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder />
        )
      }
      resultText={valid ? `BMR: ${round(bmr, 0)} kcal/day` : ""}
      onReset={() => {
        setWeight("");
        setHeight("");
        setAge("");
      }}
      formula={
        <p>
          Mifflin-St Jeor. Men: <Formula>10w + 6.25h − 5a + 5</Formula>. Women:{" "}
          <Formula>10w + 6.25h − 5a − 161</Formula> (w kg, h cm, a years).
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>10 × {w} = {formatNumber(10 * w)}</>,
              <>6.25 × {h} = {formatNumber(6.25 * h)}</>,
              <>5 × {a} = {formatNumber(5 * a)}</>,
              <>BMR = {formatNumber(10 * w)} + {formatNumber(6.25 * h)} − {formatNumber(5 * a)} {male ? "+ 5" : "− 161"} = {formatNumber(bmr, { maximumFractionDigits: 0 })} kcal/day</>,
            ]}
          />
        ) : undefined
      }
      note="BMR is the energy your body uses at rest. Multiply by an activity factor for total daily needs (TDEE)."
    />
  );
}
