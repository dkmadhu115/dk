"use client";
// Marks calculator: totals across subjects with an overall percentage and pass/fail check.
import { useState } from "react";
import {
  CalcShell,
  TextField,
  NumberField,
  ResultHero,
  ResultStat,
  ResultGrid,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import { formatNumber, formatPercent } from "@/lib/format";

type Subject = { id: number; name: string; obtained: string; max: string };

const PASS_MARK = 35;
let nextId = 4;

export default function MarksCalculator() {
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: 1, name: "Subject 1", obtained: "78", max: "100" },
    { id: 2, name: "Subject 2", obtained: "65", max: "100" },
    { id: 3, name: "Subject 3", obtained: "88", max: "100" },
  ]);

  const update = (id: number, key: keyof Subject, value: string) =>
    setSubjects((prev) => prev.map((s) => (s.id === id ? { ...s, [key]: value } : s)));

  const addRow = () =>
    setSubjects((prev) => [...prev, { id: nextId++, name: `Subject ${prev.length + 1}`, obtained: "", max: "100" }]);

  const removeRow = (id: number) => setSubjects((prev) => prev.filter((s) => s.id !== id));

  let totalObtained = 0;
  let totalMax = 0;
  for (const s of subjects) {
    const mx = parseFloat(s.max) || 0;
    const ob = parseFloat(s.obtained) || 0;
    if (mx <= 0) continue;
    totalMax += mx;
    totalObtained += ob;
  }

  const percentage = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;
  const valid = totalMax > 0;
  const passed = percentage >= PASS_MARK;

  return (
    <CalcShell
      inputsTitle="Subjects"
      resultsTitle="Overall result"
      inputs={
        <div className="space-y-4">
          {subjects.map((s) => (
            <div key={s.id} className="rounded-lg border bg-card/40 p-3 space-y-3">
              <div className="flex items-center gap-2">
                <TextField id={`name-${s.id}`} label="Subject" value={s.name} onChange={(v) => update(s.id, "name", v)} className="flex-1" />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="mt-6 shrink-0"
                  aria-label="Remove subject"
                  disabled={subjects.length <= 1}
                  onClick={() => removeRow(s.id)}
                >
                  <Icon name="Trash2" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <NumberField id={`ob-${s.id}`} label="Marks obtained" value={s.obtained} onChange={(v) => update(s.id, "obtained", v)} min={0} />
                <NumberField id={`mx-${s.id}`} label="Max marks" value={s.max} onChange={(v) => update(s.id, "max", v)} min={0} />
              </div>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addRow}>
            <Icon name="Plus" /> Add subject
          </Button>
        </div>
      }
      results={
        valid ? (
          <>
            <ResultHero label="Overall percentage" value={formatPercent(percentage)} sub={passed ? "Pass" : `Below ${PASS_MARK}% pass mark`} />
            <ResultGrid cols={2}>
              <ResultStat label="Total obtained" value={formatNumber(totalObtained)} />
              <ResultStat label="Total max" value={formatNumber(totalMax)} />
              <ResultStat label="Result" value={passed ? "PASS" : "FAIL"} highlight />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Add subjects with max marks.</ResultPlaceholder>
        )
      }
      resultText={valid ? `Total ${formatNumber(totalObtained)}/${formatNumber(totalMax)} = ${formatPercent(percentage)} (${passed ? "Pass" : "Fail"})` : ""}
      onReset={() =>
        setSubjects([
          { id: 1, name: "Subject 1", obtained: "78", max: "100" },
          { id: 2, name: "Subject 2", obtained: "65", max: "100" },
          { id: 3, name: "Subject 3", obtained: "88", max: "100" },
        ])
      }
      formula={
        <p>
          <Formula>percentage = totalObtained / totalMax × 100</Formula>. Pass if ≥ {PASS_MARK}%.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Total obtained = {formatNumber(totalObtained)}</>,
              <>Total max = {formatNumber(totalMax)}</>,
              <>Percentage = {formatNumber(totalObtained)} / {formatNumber(totalMax)} × 100 = {formatPercent(percentage)}</>,
              <>{percentage >= PASS_MARK ? "Pass" : "Fail"} (threshold {PASS_MARK}%)</>,
            ]}
          />
        ) : undefined
      }
    />
  );
}
