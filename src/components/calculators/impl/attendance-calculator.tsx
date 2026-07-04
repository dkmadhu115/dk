"use client";
// Attendance calculator: current %, classes you can skip, or classes you must attend to reach a target.
import { useState } from "react";
import {
  CalcShell,
  NumberField,
  SliderField,
  ResultHero,
  ResultStat,
  ResultGrid,
  ResultPlaceholder,
  Formula,
  Steps,
} from "@/components/calculators/shared";
import { formatNumber, formatPercent } from "@/lib/format";

export default function AttendanceCalculator() {
  const [attended, setAttended] = useState("42");
  const [total, setTotal] = useState("50");
  const [target, setTarget] = useState(75);

  const att = parseFloat(attended);
  const tot = parseFloat(total);
  const valid = !Number.isNaN(att) && !Number.isNaN(tot) && tot > 0 && att >= 0 && att <= tot;

  const current = valid ? (att / tot) * 100 : 0;
  const aboveTarget = current >= target;

  // Classes you can still miss while staying at/above target: floor(attended*100/target - total)
  const canMiss = valid && target > 0 ? Math.max(0, Math.floor((att * 100) / target - tot)) : 0;

  // Consecutive classes needed to reach target: ceil((target*total - 100*attended)/(100 - target))
  const needAttend =
    valid && target < 100 ? Math.max(0, Math.ceil((target * tot - 100 * att) / (100 - target))) : 0;

  return (
    <CalcShell
      inputsTitle="Attendance"
      resultsTitle="Status"
      inputs={
        <>
          <NumberField id="attended" label="Classes attended" value={attended} onChange={setAttended} min={0} />
          <NumberField id="total" label="Total classes held" value={total} onChange={setTotal} min={0} />
          <SliderField label="Required attendance" value={target} onChange={setTarget} min={0} max={100} step={1} format={(v) => `${v}%`} />
        </>
      }
      results={
        valid ? (
          <>
            <ResultHero
              label="Current attendance"
              value={formatPercent(current)}
              sub={aboveTarget ? `Above the ${target}% requirement` : `Below the ${target}% requirement`}
            />
            <ResultGrid cols={1}>
              {aboveTarget ? (
                <ResultStat label="Classes you can still miss" value={`${formatNumber(canMiss)} class${canMiss === 1 ? "" : "es"}`} highlight />
              ) : (
                <ResultStat label="Consecutive classes to attend" value={`${formatNumber(needAttend)} class${needAttend === 1 ? "" : "es"}`} highlight />
              )}
              <ResultStat label="Attended / Total" value={`${formatNumber(att)} / ${formatNumber(tot)}`} />
            </ResultGrid>
          </>
        ) : (
          <ResultPlaceholder>Enter attended and total classes (attended ≤ total).</ResultPlaceholder>
        )
      }
      resultText={
        valid
          ? aboveTarget
            ? `Attendance ${formatPercent(current)} — you can miss ${formatNumber(canMiss)} more class(es).`
            : `Attendance ${formatPercent(current)} — attend ${formatNumber(needAttend)} more class(es) to reach ${target}%.`
          : ""
      }
      onReset={() => {
        setAttended("42");
        setTotal("50");
        setTarget(75);
      }}
      formula={
        <p>
          Current = <Formula>attended / total × 100</Formula>. To reach target:{" "}
          <Formula>ceil((target·total − 100·attended) / (100 − target))</Formula>.
        </p>
      }
      steps={
        valid ? (
          <Steps
            items={
              aboveTarget
                ? [
                    <>Current = {formatNumber(att)} / {formatNumber(tot)} × 100 = {formatPercent(current)}</>,
                    <>You are above {target}%. Max classes to miss = floor({formatNumber(att)}×100/{target} − {formatNumber(tot)}) = {formatNumber(canMiss)}</>,
                  ]
                : [
                    <>Current = {formatNumber(att)} / {formatNumber(tot)} × 100 = {formatPercent(current)}</>,
                    <>Needed = ceil(({target}×{formatNumber(tot)} − 100×{formatNumber(att)}) / (100 − {target})) = {formatNumber(needAttend)}</>,
                  ]
            }
          />
        ) : undefined
      }
    />
  );
}
