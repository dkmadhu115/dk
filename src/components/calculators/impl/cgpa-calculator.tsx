"use client";
// CGPA calculator: credit-weighted average of semester GPAs, with a percentage estimate.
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

type Semester = { id: number; label: string; gpa: string; credits: string };

let nextId = 3;

export default function CgpaCalculator() {
  const [rows, setRows] = useState<Semester[]>([
    { id: 1, label: "Semester 1", gpa: "8.2", credits: "20" },
    { id: 2, label: "Semester 2", gpa: "8.8", credits: "22" },
  ]);

  const update = (id: number, key: keyof Semester, value: string) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [key]: value } : r)));

  const addRow = () =>
    setRows((prev) => [...prev, { id: nextId++, label: `Semester ${prev.length + 1}`, gpa: "", credits: "" }]);

  const removeRow = (id: number) => setRows((prev) => prev.filter((r) => r.id !== id));

  let totalCredits = 0;
  let weighted = 0;
  for (const r of rows) {
    const cr = parseFloat(r.credits) || 0;
    const g = parseFloat(r.gpa);
    if (cr <= 0 || Number.isNaN(g)) continue;
    totalCredits += cr;
    weighted += g * cr;
  }

  const cgpa = totalCredits > 0 ? weighted / totalCredits : 0;
  const percentage = cgpa * 9.5;
  const valid = totalCredits > 0;

  return (
    <CalcShell
      inputsTitle="Semesters"
      resultsTitle="Your CGPA"
      inputs={
        <div className="space-y-4">
          {rows.map((r) => (
            <div key={r.id} className="rounded-lg border bg-card/40 p-3 space-y-3">
              <div className="flex items-center gap-2">
                <TextField id={`label-${r.id}`} label="Semester" value={r.label} onChange={(v) => update(r.id, "label", v)} className="flex-1" />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="mt-6 shrink-0"
                  aria-label="Remove semester"
                  disabled={rows.length <= 1}
                  onClick={() => removeRow(r.id)}
                >
                  <Icon name="Trash2" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <NumberField id={`gpa-${r.id}`} label="GPA" value={r.gpa} onChange={(v) => update(r.id, "gpa", v)} min={0} max={10} step={0.01} />
                <NumberField id={`cr-${r.id}`} label="Credits" value={r.credits} onChange={(v) => update(r.id, "credits", v)} min={0} step={0.5} />
              </div>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addRow}>
            <Icon name="Plus" /> Add semester
          </Button>
        </div>
      }
      results={
        valid ? (
          <>
            <ResultHero label="CGPA" value={formatNumber(cgpa, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} sub={`≈ ${formatPercent(percentage)} equivalent`} />
            <ResultGrid cols={2}>
              <ResultStat label="Total credits" value={formatNumber(totalCredits)} />
              <ResultStat label="Percentage (CGPA × 9.5)" value={formatPercent(percentage)} highlight />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Add semesters with GPA and credits.</ResultPlaceholder>
        )
      }
      resultText={valid ? `CGPA: ${formatNumber(cgpa, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${formatPercent(percentage)})` : ""}
      onReset={() =>
        setRows([
          { id: 1, label: "Semester 1", gpa: "8.2", credits: "20" },
          { id: 2, label: "Semester 2", gpa: "8.8", credits: "22" },
        ])
      }
      formula={
        <p>
          <Formula>CGPA = Σ(GPA × credits) / Σcredits</Formula>. Percentage estimate = <Formula>CGPA × 9.5</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Weighted GPA = Σ(GPA × credits) = {formatNumber(weighted)}</>,
              <>Total credits = {formatNumber(totalCredits)}</>,
              <>CGPA = {formatNumber(weighted)} / {formatNumber(totalCredits)} = {formatNumber(cgpa, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</>,
              <>Percentage ≈ {formatNumber(cgpa, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} × 9.5 = {formatPercent(percentage)}</>,
            ]}
          />
        ) : undefined
      }
      note={<p>The 9.5 multiplier is a common approximation and may differ by institution.</p>}
    />
  );
}
