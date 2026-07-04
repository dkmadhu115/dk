"use client";
// Percentage calculator with three modes: X% of Y, X is what % of Y, and % change.
import { useState } from "react";
import {
  CalcShell,
  NumberField,
  SelectField,
  ResultHero,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import { formatNumber, formatPercent } from "@/lib/format";

const modeOptions = [
  { value: "of", label: "What is X% of Y" },
  { value: "percent", label: "X is what % of Y" },
  { value: "change", label: "% change from X to Y" },
];

export default function PercentageCalculator() {
  const [mode, setMode] = useState("of");
  const [x, setX] = useState("25");
  const [y, setY] = useState("200");

  const xn = parseFloat(x);
  const yn = parseFloat(y);
  const hasX = !Number.isNaN(xn);
  const hasY = !Number.isNaN(yn);

  let labelX = "X";
  let labelY = "Y";
  if (mode === "of") {
    labelX = "Percentage (X%)";
    labelY = "Of value (Y)";
  } else if (mode === "percent") {
    labelX = "Value (X)";
    labelY = "Total (Y)";
  } else {
    labelX = "Original value (X)";
    labelY = "New value (Y)";
  }

  let valid = hasX && hasY;
  let result = 0;
  let resultLabel = "";
  let resultDisplay = "";
  const steps: React.ReactNode[] = [];

  if (mode === "of") {
    result = (xn / 100) * yn;
    resultLabel = `${formatNumber(xn)}% of ${formatNumber(yn)}`;
    resultDisplay = formatNumber(result);
    if (valid) {
      steps.push(
        <>Convert percent: {formatNumber(xn)}% = {formatNumber(xn / 100)}</>,
        <>Multiply: {formatNumber(xn / 100)} × {formatNumber(yn)} = {formatNumber(result)}</>,
      );
    }
  } else if (mode === "percent") {
    valid = hasX && hasY && yn !== 0;
    result = (xn / yn) * 100;
    resultLabel = `${formatNumber(xn)} is this % of ${formatNumber(yn)}`;
    resultDisplay = formatPercent(result);
    if (valid) {
      steps.push(
        <>Divide: {formatNumber(xn)} / {formatNumber(yn)} = {formatNumber(xn / yn)}</>,
        <>Multiply by 100: {formatNumber(xn / yn)} × 100 = {formatPercent(result)}</>,
      );
    }
  } else {
    valid = hasX && hasY && xn !== 0;
    result = ((yn - xn) / xn) * 100;
    resultLabel = `Change from ${formatNumber(xn)} to ${formatNumber(yn)}`;
    resultDisplay = formatPercent(result);
    if (valid) {
      steps.push(
        <>Difference: {formatNumber(yn)} − {formatNumber(xn)} = {formatNumber(yn - xn)}</>,
        <>Divide by original: {formatNumber(yn - xn)} / {formatNumber(xn)} = {formatNumber((yn - xn) / xn)}</>,
        <>Multiply by 100: {formatPercent(result)} ({result >= 0 ? "increase" : "decrease"})</>,
      );
    }
  }

  return (
    <CalcShell
      inputsTitle="Values"
      resultsTitle="Result"
      inputs={
        <>
          <SelectField label="Mode" value={mode} onChange={setMode} options={modeOptions} />
          <NumberField id="x" label={labelX} value={x} onChange={setX} />
          <NumberField id="y" label={labelY} value={y} onChange={setY} />
        </>
      }
      results={
        valid ? (
          <ResultHero label={resultLabel} value={resultDisplay} />
        ) : (
          <ResultPlaceholder>Enter both values to calculate.</ResultPlaceholder>
        )
      }
      resultText={valid ? `${resultLabel}: ${resultDisplay}` : ""}
      onReset={() => {
        setMode("of");
        setX("25");
        setY("200");
      }}
      formula={
        <p>
          {mode === "of" && <Formula>result = X/100 × Y</Formula>}
          {mode === "percent" && <Formula>result = X/Y × 100</Formula>}
          {mode === "change" && <Formula>result = (Y − X)/X × 100</Formula>}
        </p>
      }
      steps={valid ? <Steps items={steps} /> : undefined}
    />
  );
}
