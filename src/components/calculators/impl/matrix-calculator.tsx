"use client";
// Matrix calculator: A±B, A×B, transpose A, scalar×A for 2×2 or 3×3 matrices.
import { useState } from "react";
import {
  CalcShell,
  SelectField,
  NumberField,
  Field,
  ResultPlaceholder,
  Formula,
} from "@/components/calculators/shared";
import { formatNumber } from "@/lib/format";

type Matrix = number[][];

const sizeOptions = [
  { value: "2", label: "2 × 2" },
  { value: "3", label: "3 × 3" },
];
const opOptions = [
  { value: "add", label: "A + B" },
  { value: "sub", label: "A − B" },
  { value: "mul", label: "A × B" },
  { value: "transpose", label: "Transpose A" },
  { value: "scalar", label: "Scalar × A" },
];

function makeGrid(n: number, fill = 0): string[][] {
  return Array.from({ length: n }, () => Array.from({ length: n }, () => String(fill)));
}

function parse(grid: string[][]): Matrix {
  return grid.map((row) => row.map((c) => (c.trim() === "" ? 0 : Number(c))));
}

function add(a: Matrix, b: Matrix, sign: 1 | -1): Matrix {
  return a.map((row, i) => row.map((v, j) => v + sign * b[i][j]));
}
function multiply(a: Matrix, b: Matrix): Matrix {
  const n = a.length;
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      let s = 0;
      for (let k = 0; k < n; k++) s += a[i][k] * b[k][j];
      return s;
    }),
  );
}
function transpose(a: Matrix): Matrix {
  return a.map((_, i) => a.map((row) => row[i]));
}
function scalarMul(a: Matrix, s: number): Matrix {
  return a.map((row) => row.map((v) => v * s));
}

function MatrixGrid({
  title,
  grid,
  onChange,
}: {
  title: string;
  grid: string[][];
  onChange: (i: number, j: number, v: string) => void;
}) {
  const n = grid.length;
  return (
    <Field label={title}>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
      >
        {grid.map((row, i) =>
          row.map((cell, j) => (
            <NumberField
              key={`${i}-${j}`}
              id={`${title}-${i}-${j}`}
              label={`r${i + 1}c${j + 1}`}
              value={cell}
              onChange={(v) => onChange(i, j, v)}
              className="[&_label]:sr-only"
            />
          )),
        )}
      </div>
    </Field>
  );
}

function ResultMatrix({ m }: { m: Matrix }) {
  const n = m.length;
  const cols = m[0]?.length ?? n;
  return (
    <div className="rounded-xl border bg-card/50 p-4">
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {m.map((row, i) =>
          row.map((v, j) => (
            <div
              key={`${i}-${j}`}
              className="rounded-md bg-primary/10 px-3 py-2 text-center font-mono text-sm font-semibold tabular-nums"
            >
              {formatNumber(v, { maximumFractionDigits: 4 })}
            </div>
          )),
        )}
      </div>
    </div>
  );
}

export default function MatrixCalculator() {
  const [size, setSize] = useState("2");
  const [op, setOp] = useState("add");
  const [a, setA] = useState<string[][]>(makeGrid(2));
  const [b, setB] = useState<string[][]>(makeGrid(2));
  const [scalar, setScalar] = useState("2");

  const n = Number(size);

  function resize(newSize: string) {
    const nn = Number(newSize);
    setSize(newSize);
    setA((prev) => resizeGrid(prev, nn));
    setB((prev) => resizeGrid(prev, nn));
  }
  function resizeGrid(prev: string[][], nn: number): string[][] {
    return Array.from({ length: nn }, (_, i) =>
      Array.from({ length: nn }, (_, j) => prev[i]?.[j] ?? "0"),
    );
  }

  const setCell = (
    setter: React.Dispatch<React.SetStateAction<string[][]>>,
  ) => (i: number, j: number, v: string) =>
    setter((g) => g.map((row, ri) => row.map((c, ci) => (ri === i && ci === j ? v : c))));

  const needsB = op === "add" || op === "sub" || op === "mul";
  const needsScalar = op === "scalar";

  const A = parse(a);
  const B = parse(b);
  const sc = Number(scalar);

  let result: Matrix | null = null;
  let opSymbol = "";
  try {
    if (op === "add") {
      result = add(A, B, 1);
      opSymbol = "A + B";
    } else if (op === "sub") {
      result = add(A, B, -1);
      opSymbol = "A − B";
    } else if (op === "mul") {
      result = multiply(A, B);
      opSymbol = "A × B";
    } else if (op === "transpose") {
      result = transpose(A);
      opSymbol = "Aᵀ";
    } else if (op === "scalar") {
      result = Number.isNaN(sc) ? null : scalarMul(A, sc);
      opSymbol = `${formatNumber(sc)} × A`;
    }
  } catch {
    result = null;
  }

  const valid = result !== null;
  const resultText = valid
    ? `${opSymbol} = [${result!.map((r) => r.join(", ")).join("; ")}]`
    : "";

  return (
    <CalcShell
      inputsTitle="Matrices"
      resultsTitle="Result"
      inputs={
        <>
          <SelectField label="Size" value={size} onChange={resize} options={sizeOptions} />
          <SelectField label="Operation" value={op} onChange={setOp} options={opOptions} />
          <MatrixGrid title="Matrix A" grid={a} onChange={setCell(setA)} />
          {needsB && <MatrixGrid title="Matrix B" grid={b} onChange={setCell(setB)} />}
          {needsScalar && (
            <NumberField id="scalar" label="Scalar" value={scalar} onChange={setScalar} />
          )}
        </>
      }
      results={
        valid ? (
          <div className="space-y-3">
            <div className="text-sm font-medium text-muted-foreground">{opSymbol}</div>
            <ResultMatrix m={result!} />
          </div>
        ) : (
          <ResultPlaceholder>Enter valid matrix values.</ResultPlaceholder>
        )
      }
      resultText={resultText}
      onReset={() => {
        setSize("2");
        setOp("add");
        setA(makeGrid(2));
        setB(makeGrid(2));
        setScalar("2");
      }}
      formula={
        <div className="space-y-2">
          <p>
            <Formula>(A ± B)ᵢⱼ = Aᵢⱼ ± Bᵢⱼ</Formula>
          </p>
          <p>
            <Formula>(A × B)ᵢⱼ = Σₖ Aᵢₖ · Bₖⱼ</Formula>
          </p>
          <p>
            Transpose swaps rows &amp; columns: <Formula>(Aᵀ)ᵢⱼ = Aⱼᵢ</Formula>. All
            operations use {n}×{n} matrices.
          </p>
        </div>
      }
    />
  );
}
