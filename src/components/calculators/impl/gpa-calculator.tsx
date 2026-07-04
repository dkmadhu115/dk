"use client";
// GPA calculator: weighted average of course grade points by credit hours.
import { useState } from "react";
import {
  CalcShell,
  TextField,
  SelectField,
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
import { formatNumber } from "@/lib/format";

const gradeOptions = [
  { value: "4.0", label: "A+ (4.0)" },
  { value: "4.0a", label: "A (4.0)" },
  { value: "3.7", label: "A− (3.7)" },
  { value: "3.3", label: "B+ (3.3)" },
  { value: "3.0", label: "B (3.0)" },
  { value: "2.7", label: "B− (2.7)" },
  { value: "2.3", label: "C+ (2.3)" },
  { value: "2.0", label: "C (2.0)" },
  { value: "1.7", label: "C− (1.7)" },
  { value: "1.0", label: "D (1.0)" },
  { value: "0.0", label: "F (0.0)" },
];

const gradeValue = (v: string) => parseFloat(v);

type Course = { id: number; name: string; grade: string; credits: string };

let nextId = 4;

export default function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "Course 1", grade: "4.0", credits: "3" },
    { id: 2, name: "Course 2", grade: "3.3", credits: "4" },
    { id: 3, name: "Course 3", grade: "3.0", credits: "3" },
  ]);

  const update = (id: number, key: keyof Course, value: string) =>
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, [key]: value } : c)));

  const addRow = () =>
    setCourses((prev) => [...prev, { id: nextId++, name: `Course ${prev.length + 1}`, grade: "4.0", credits: "3" }]);

  const removeRow = (id: number) => setCourses((prev) => prev.filter((c) => c.id !== id));

  let totalCredits = 0;
  let totalPoints = 0;
  for (const c of courses) {
    const cr = parseFloat(c.credits) || 0;
    if (cr <= 0) continue;
    totalCredits += cr;
    totalPoints += gradeValue(c.grade) * cr;
  }

  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
  const valid = totalCredits > 0;

  return (
    <CalcShell
      inputsTitle="Courses"
      resultsTitle="Your GPA"
      inputs={
        <div className="space-y-4">
          {courses.map((c) => (
            <div key={c.id} className="rounded-lg border bg-card/40 p-3 space-y-3">
              <div className="flex items-center gap-2">
                <TextField id={`name-${c.id}`} label="Course" value={c.name} onChange={(v) => update(c.id, "name", v)} className="flex-1" />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="mt-6 shrink-0"
                  aria-label="Remove course"
                  disabled={courses.length <= 1}
                  onClick={() => removeRow(c.id)}
                >
                  <Icon name="Trash2" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <SelectField label="Grade" value={c.grade} onChange={(v) => update(c.id, "grade", v)} options={gradeOptions} />
                <NumberField id={`cr-${c.id}`} label="Credits" value={c.credits} onChange={(v) => update(c.id, "credits", v)} min={0} step={0.5} />
              </div>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addRow}>
            <Icon name="Plus" /> Add course
          </Button>
        </div>
      }
      results={
        valid ? (
          <>
            <ResultHero label="GPA" value={formatNumber(gpa, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} sub="on a 4.0 scale" />
            <ResultGrid cols={2}>
              <ResultStat label="Total credits" value={formatNumber(totalCredits)} highlight />
              <ResultStat label="Grade points" value={formatNumber(totalPoints)} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Add courses with credits to see your GPA.</ResultPlaceholder>
        )
      }
      resultText={valid ? `GPA: ${formatNumber(gpa, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} across ${formatNumber(totalCredits)} credits` : ""}
      onReset={() =>
        setCourses([
          { id: 1, name: "Course 1", grade: "4.0", credits: "3" },
          { id: 2, name: "Course 2", grade: "3.3", credits: "4" },
          { id: 3, name: "Course 3", grade: "3.0", credits: "3" },
        ])
      }
      formula={
        <p>
          <Formula>GPA = Σ(gradePoint × credits) / Σcredits</Formula>
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>Total grade points = Σ(gradePoint × credits) = {formatNumber(totalPoints)}</>,
              <>Total credits = {formatNumber(totalCredits)}</>,
              <>GPA = {formatNumber(totalPoints)} / {formatNumber(totalCredits)} = {formatNumber(gpa, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</>,
            ]}
          />
        ) : undefined
      }
      note={<p>A+ and A both map to 4.0 on the standard 4.0 scale.</p>}
    />
  );
}
