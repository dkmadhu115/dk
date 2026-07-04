"use client";
// Grade calculator: map a score % to a letter grade, plus a "required final score" helper.
import { useState } from "react";
import {
  CalcShell,
  NumberField,
  ResultHero,
  ResultStat,
  ResultGrid,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import { formatNumber, formatPercent } from "@/lib/format";

type Scale = { min: number; letter: string; gpa: number; desc: string };

const SCALE: Scale[] = [
  { min: 90, letter: "A+", gpa: 4.0, desc: "Outstanding" },
  { min: 80, letter: "A", gpa: 4.0, desc: "Excellent" },
  { min: 70, letter: "B", gpa: 3.0, desc: "Good" },
  { min: 60, letter: "C", gpa: 2.0, desc: "Satisfactory" },
  { min: 50, letter: "D", gpa: 1.0, desc: "Pass" },
  { min: 0, letter: "F", gpa: 0.0, desc: "Fail" },
];

const gradeFor = (score: number): Scale => SCALE.find((s) => score >= s.min) ?? SCALE[SCALE.length - 1];

export default function GradeCalculator() {
  const [score, setScore] = useState("85");
  const [current, setCurrent] = useState("82");
  const [finalWeight, setFinalWeight] = useState("30");
  const [targetGrade, setTargetGrade] = useState("80");

  const sc = parseFloat(score);
  const validScore = !Number.isNaN(sc) && sc >= 0 && sc <= 100;
  const grade = validScore ? gradeFor(sc) : SCALE[SCALE.length - 1];

  const cur = parseFloat(current);
  const w = parseFloat(finalWeight);
  const target = parseFloat(targetGrade);
  const helperValid =
    !Number.isNaN(cur) && !Number.isNaN(w) && !Number.isNaN(target) && w > 0 && w <= 100;

  // target = current*(1-w/100) + final*(w/100)  =>  final = (target - current*(1-w/100)) / (w/100)
  const wf = w / 100;
  const neededFinal = helperValid ? (target - cur * (1 - wf)) / wf : 0;
  const achievable = neededFinal <= 100;

  return (
    <CalcShell
      inputsTitle="Score"
      resultsTitle="Grade"
      inputs={
        <>
          <NumberField id="score" label="Score (%)" value={score} onChange={setScore} min={0} max={100} unit="%" />
          <div className="rounded-lg border bg-card/40 p-3 space-y-3">
            <p className="text-sm font-medium">Required final score helper</p>
            <NumberField id="current" label="Current grade (%)" value={current} onChange={setCurrent} min={0} max={100} unit="%" />
            <NumberField id="weight" label="Weight of final (%)" value={finalWeight} onChange={setFinalWeight} min={0} max={100} unit="%" />
            <NumberField id="target" label="Target grade (%)" value={targetGrade} onChange={setTargetGrade} min={0} max={100} unit="%" />
          </div>
        </>
      }
      results={
        validScore ? (
          <>
            <ResultHero label={`Grade for ${formatPercent(sc)}`} value={grade.letter} sub={`${grade.desc} · ${formatNumber(grade.gpa, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} GPA`} />
            <ResultGrid cols={2}>
              <ResultStat label="Letter grade" value={grade.letter} highlight />
              <ResultStat label="GPA point" value={formatNumber(grade.gpa, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} />
            </ResultGrid>
            {helperValid && (
              <ResultGrid cols={2}>
                <ResultStat
                  label="Required final score"
                  value={neededFinal <= 0 ? "Already met" : formatPercent(neededFinal)}
                  highlight
                />
                <ResultStat label="Achievable?" value={neededFinal <= 0 ? "Yes" : achievable ? "Yes" : "Not with 100%"} />
              </ResultGrid>
            )}
          </>
        ) : (
          <ResultPlaceholder>Enter a score between 0 and 100.</ResultPlaceholder>
        )
      }
      resultText={validScore ? `${formatPercent(sc)} → ${grade.letter} (${formatNumber(grade.gpa, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} GPA)` : ""}
      onReset={() => {
        setScore("85");
        setCurrent("82");
        setFinalWeight("30");
        setTargetGrade("80");
      }}
      formula={
        <p>
          Grade by scale (A+ ≥90, A ≥80, B ≥70, C ≥60, D ≥50, F &lt;50). Required final ={" "}
          <Formula>(target − current·(1 − w)) / w</Formula>.
        </p>
      }
      steps={
        validScore ? (
          <Steps
            items={[
              <>Score {formatPercent(sc)} falls in the {grade.letter} band (≥ {grade.min}%).</>,
              <>Grade {grade.letter} — {grade.desc}, {formatNumber(grade.gpa, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} GPA.</>,
              ...(helperValid
                ? [
                    <>Required final = ({formatNumber(target)} − {formatNumber(cur)}×{formatNumber(1 - wf)}) / {formatNumber(wf)} = {formatPercent(neededFinal)}{neededFinal > 100 ? " (not achievable)" : ""}</>,
                  ]
                : []),
            ]}
          />
        ) : undefined
      }
      note={<p>The required-final helper assumes your current grade covers the remaining {formatNumber(100 - (w || 0))}% weight.</p>}
    />
  );
}
