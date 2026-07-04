"use client";
// Scientific calculator: tokenizer + shunting-yard → RPN evaluator (no eval/Function).
import { useState, useCallback } from "react";
import { CalcShell, Formula } from "@/components/calculators/shared";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format";

type TokenType = "num" | "op" | "lparen" | "rparen" | "func" | "const";
interface Token {
  type: TokenType;
  value: string;
}

const FUNCS = new Set(["sin", "cos", "tan", "ln", "log", "sqrt"]);
// Precedence & associativity for binary operators.
const BIN_OPS: Record<string, { prec: number; right: boolean }> = {
  "+": { prec: 2, right: false },
  "-": { prec: 2, right: false },
  "*": { prec: 3, right: false },
  "/": { prec: 3, right: false },
  "^": { prec: 5, right: true },
};

/** Tokenize an infix expression string. Handles unary minus, %, !, implicit π/e. */
function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const src = input.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/√/g, "sqrt");
  while (i < src.length) {
    const c = src[i];
    if (c === " ") {
      i++;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      let num = "";
      while (i < src.length && /[0-9.]/.test(src[i])) {
        num += src[i];
        i++;
      }
      tokens.push({ type: "num", value: num });
      continue;
    }
    if (/[a-z]/i.test(c)) {
      let name = "";
      while (i < src.length && /[a-z]/i.test(src[i])) {
        name += src[i];
        i++;
      }
      const lower = name.toLowerCase();
      if (lower === "pi") tokens.push({ type: "const", value: "pi" });
      else if (lower === "e") tokens.push({ type: "const", value: "e" });
      else if (FUNCS.has(lower)) tokens.push({ type: "func", value: lower });
      else throw new Error(`Unknown symbol: ${name}`);
      continue;
    }
    if (c === "π") {
      tokens.push({ type: "const", value: "pi" });
      i++;
      continue;
    }
    if (c === "(") {
      tokens.push({ type: "lparen", value: "(" });
      i++;
      continue;
    }
    if (c === ")") {
      tokens.push({ type: "rparen", value: ")" });
      i++;
      continue;
    }
    if (c === "!" || c === "%") {
      tokens.push({ type: "op", value: c });
      i++;
      continue;
    }
    if ("+-*/^".includes(c)) {
      tokens.push({ type: "op", value: c });
      i++;
      continue;
    }
    throw new Error(`Unexpected character: ${c}`);
  }
  return tokens;
}

/** Convert infix tokens to RPN via shunting-yard, tagging unary minus. */
function toRPN(tokens: Token[]): Token[] {
  const output: Token[] = [];
  const stack: Token[] = [];
  let prev: Token | null = null;
  for (const tok of tokens) {
    if (tok.type === "num" || tok.type === "const") {
      output.push(tok);
    } else if (tok.type === "func") {
      stack.push(tok);
    } else if (tok.type === "op") {
      if (tok.value === "!" || tok.value === "%") {
        // postfix unary — apply immediately to top operand
        output.push({ type: "op", value: "u" + tok.value });
      } else if (
        tok.value === "-" &&
        (prev === null || prev.type === "op" || prev.type === "lparen" || prev.type === "func")
      ) {
        // unary minus
        stack.push({ type: "op", value: "neg" });
      } else {
        const o1 = BIN_OPS[tok.value];
        while (stack.length) {
          const top = stack[stack.length - 1];
          if (top.type === "func" || top.value === "neg") {
            output.push(stack.pop() as Token);
            continue;
          }
          const o2 = BIN_OPS[top.value];
          if (o2 && (o2.prec > o1.prec || (o2.prec === o1.prec && !o1.right))) {
            output.push(stack.pop() as Token);
          } else break;
        }
        stack.push(tok);
      }
    } else if (tok.type === "lparen") {
      stack.push(tok);
    } else if (tok.type === "rparen") {
      while (stack.length && stack[stack.length - 1].type !== "lparen") {
        output.push(stack.pop() as Token);
      }
      if (!stack.length) throw new Error("Mismatched parentheses");
      stack.pop(); // discard lparen
      if (stack.length && stack[stack.length - 1].type === "func") {
        output.push(stack.pop() as Token);
      }
    }
    prev = tok;
  }
  while (stack.length) {
    const top = stack.pop() as Token;
    if (top.type === "lparen") throw new Error("Mismatched parentheses");
    output.push(top);
  }
  return output;
}

function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) throw new Error("Invalid factorial");
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}

/** Evaluate RPN. `deg` toggles degree mode for trig. */
function evalRPN(rpn: Token[], deg: boolean): number {
  const st: number[] = [];
  const toRad = (x: number) => (deg ? (x * Math.PI) / 180 : x);
  for (const tok of rpn) {
    if (tok.type === "num") {
      st.push(parseFloat(tok.value));
    } else if (tok.type === "const") {
      st.push(tok.value === "pi" ? Math.PI : Math.E);
    } else if (tok.type === "func") {
      const a = st.pop();
      if (a === undefined) throw new Error("Invalid expression");
      switch (tok.value) {
        case "sin":
          st.push(Math.sin(toRad(a)));
          break;
        case "cos":
          st.push(Math.cos(toRad(a)));
          break;
        case "tan":
          st.push(Math.tan(toRad(a)));
          break;
        case "ln":
          st.push(Math.log(a));
          break;
        case "log":
          st.push(Math.log10(a));
          break;
        case "sqrt":
          st.push(Math.sqrt(a));
          break;
      }
    } else if (tok.type === "op") {
      if (tok.value === "neg") {
        const a = st.pop();
        if (a === undefined) throw new Error("Invalid expression");
        st.push(-a);
      } else if (tok.value === "u!") {
        const a = st.pop();
        if (a === undefined) throw new Error("Invalid expression");
        st.push(factorial(a));
      } else if (tok.value === "u%") {
        const a = st.pop();
        if (a === undefined) throw new Error("Invalid expression");
        st.push(a / 100);
      } else {
        const b = st.pop();
        const a = st.pop();
        if (a === undefined || b === undefined) throw new Error("Invalid expression");
        switch (tok.value) {
          case "+":
            st.push(a + b);
            break;
          case "-":
            st.push(a - b);
            break;
          case "*":
            st.push(a * b);
            break;
          case "/":
            st.push(a / b);
            break;
          case "^":
            st.push(Math.pow(a, b));
            break;
        }
      }
    }
  }
  if (st.length !== 1) throw new Error("Invalid expression");
  return st[0];
}

function evaluate(expr: string, deg: boolean): number {
  return evalRPN(toRPN(tokenize(expr)), deg);
}

// Button layout definition. `ins` = text inserted into the expression.
interface Btn {
  label: string;
  ins?: string;
  action?: "AC" | "DEL" | "EQ" | "DEG";
  variant?: "outline" | "secondary" | "default";
}

const ROWS: Btn[][] = [
  [
    { label: "sin", ins: "sin(", variant: "secondary" },
    { label: "cos", ins: "cos(", variant: "secondary" },
    { label: "tan", ins: "tan(", variant: "secondary" },
    { label: "ln", ins: "ln(", variant: "secondary" },
    { label: "log", ins: "log(", variant: "secondary" },
  ],
  [
    { label: "π", ins: "π", variant: "secondary" },
    { label: "e", ins: "e", variant: "secondary" },
    { label: "√", ins: "√(", variant: "secondary" },
    { label: "x²", ins: "^2", variant: "secondary" },
    { label: "x^y", ins: "^", variant: "secondary" },
  ],
  [
    { label: "AC", action: "AC", variant: "outline" },
    { label: "(", ins: "(", variant: "outline" },
    { label: ")", ins: ")", variant: "outline" },
    { label: "!", ins: "!", variant: "outline" },
    { label: "%", ins: "%", variant: "outline" },
  ],
  [
    { label: "7", ins: "7", variant: "outline" },
    { label: "8", ins: "8", variant: "outline" },
    { label: "9", ins: "9", variant: "outline" },
    { label: "⌫", action: "DEL", variant: "outline" },
    { label: "÷", ins: "÷", variant: "outline" },
  ],
  [
    { label: "4", ins: "4", variant: "outline" },
    { label: "5", ins: "5", variant: "outline" },
    { label: "6", ins: "6", variant: "outline" },
    { label: "×", ins: "×", variant: "outline" },
    { label: "−", ins: "−", variant: "outline" },
  ],
  [
    { label: "1", ins: "1", variant: "outline" },
    { label: "2", ins: "2", variant: "outline" },
    { label: "3", ins: "3", variant: "outline" },
    { label: "+", ins: "+", variant: "outline" },
    { label: "=", action: "EQ", variant: "default" },
  ],
  [
    { label: "0", ins: "0", variant: "outline" },
    { label: ".", ins: ".", variant: "outline" },
  ],
];

export default function ScientificCalculator() {
  const [expr, setExpr] = useState("");
  const [deg, setDeg] = useState(true);
  const [locked, setLocked] = useState<string | null>(null); // shown result after "="

  // Live preview of the current expression.
  let preview = "";
  if (expr.trim()) {
    try {
      const v = evaluate(expr, deg);
      preview = isFinite(v) ? formatNumber(v, { maximumFractionDigits: 10 }) : "Error";
    } catch {
      preview = "";
    }
  }

  const handle = useCallback(
    (b: Btn) => {
      if (b.action === "AC") {
        setExpr("");
        setLocked(null);
        return;
      }
      if (b.action === "DEL") {
        setLocked(null);
        setExpr((e) => e.slice(0, -1));
        return;
      }
      if (b.action === "EQ") {
        try {
          const v = evaluate(expr, deg);
          if (!isFinite(v)) {
            setLocked("Error");
          } else {
            const out = formatNumber(v, { maximumFractionDigits: 10 });
            setLocked(out);
            setExpr(String(v));
          }
        } catch {
          setLocked("Error");
        }
        return;
      }
      if (b.ins !== undefined) {
        setLocked(null);
        setExpr((e) => e + b.ins);
      }
    },
    [expr, deg],
  );

  const display = locked ?? preview;

  return (
    <CalcShell
      layout="stack"
      inputsTitle="Scientific Calculator"
      inputs={
        <div className="space-y-3">
          {/* Display */}
          <div className="rounded-xl border bg-muted/40 p-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setDeg((d) => !d)}
                className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary"
              >
                {deg ? "DEG" : "RAD"}
              </button>
              <span className="text-xs text-muted-foreground">tap DEG/RAD to toggle</span>
            </div>
            <div className="mt-2 min-h-7 break-all text-right font-mono text-lg text-muted-foreground">
              {expr || "0"}
            </div>
            <div className="min-h-9 break-all text-right font-mono text-3xl font-bold tracking-tight">
              {display || "0"}
            </div>
          </div>

          {/* Button grid */}
          <div className="space-y-2">
            {ROWS.map((row, ri) => (
              <div key={ri} className="grid grid-cols-5 gap-2">
                {row.map((b) => (
                  <Button
                    key={b.label}
                    type="button"
                    variant={b.variant ?? "outline"}
                    onClick={() => handle(b)}
                    className={
                      b.label === "0"
                        ? "col-span-3 h-11 text-base"
                        : b.label === "="
                          ? "col-span-1 h-11 text-base"
                          : "h-11 text-base"
                    }
                  >
                    {b.label}
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </div>
      }
      resultText={expr && display ? `${expr} = ${display}` : ""}
      onReset={() => {
        setExpr("");
        setLocked(null);
        setDeg(true);
      }}
      formula={
        <p>
          Expressions are parsed with a tokenizer and the shunting-yard algorithm into{" "}
          <Formula>Reverse Polish Notation</Formula>, then evaluated on a stack. Trig functions
          respect the DEG/RAD toggle. No <Formula>eval()</Formula> is used.
        </p>
      }
    />
  );
}
