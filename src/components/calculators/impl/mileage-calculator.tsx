"use client";

// Mileage calculator — fuel economy from distance travelled and fuel consumed.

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
import { formatNumber } from "@/lib/format";

const systemOptions = [
  { value: "metric", label: "Metric (km & L)" },
  { value: "imperial", label: "Imperial (miles & gallons)" },
];

export default function MileageCalculator() {
  const [distance, setDistance] = useState("450");
  const [fuel, setFuel] = useState("30");
  const [system, setSystem] = useState("metric");

  const isMetric = system === "metric";
  const distLabel = isMetric ? "km" : "mi";
  const fuelLabel = isMetric ? "L" : "gal";
  const mileageLabel = isMetric ? "km/L" : "MPG";

  const dist = parseFloat(distance);
  const fl = parseFloat(fuel);

  const valid = !isNaN(dist) && dist > 0 && !isNaN(fl) && fl > 0;

  const mileage = valid ? dist / fl : 0;
  // Alternate metric: metric -> L/100km, imperial -> gallons per 100 miles.
  const alternate = valid ? (fl / dist) * 100 : 0;
  const alternateLabel = isMetric ? "L/100km" : "gal/100mi";

  const inputs = (
    <>
      <NumberField
        id="distance"
        label="Distance travelled"
        value={distance}
        onChange={setDistance}
        min={0}
        unit={distLabel}
      />
      <NumberField
        id="fuel"
        label="Fuel consumed"
        value={fuel}
        onChange={setFuel}
        min={0}
        unit={fuelLabel}
      />
      <SelectField label="Unit system" value={system} onChange={setSystem} options={systemOptions} />
    </>
  );

  const results = valid ? (
    <>
      <ResultHero
        label="Fuel economy"
        value={`${formatNumber(mileage)} ${mileageLabel}`}
        sub={`${formatNumber(dist)} ${distLabel} on ${formatNumber(fl)} ${fuelLabel}`}
      />
      <ResultGrid>
        <ResultStat label={alternateLabel} value={formatNumber(alternate)} highlight />
        <ResultStat label="Distance per unit fuel" value={`${formatNumber(mileage)} ${mileageLabel}`} />
      </ResultGrid>
    </>
  ) : (
    <ResultPlaceholder>Enter distance and fuel consumed to calculate mileage.</ResultPlaceholder>
  );

  return (
    <CalcShell
      inputs={inputs}
      results={results}
      onReset={() => {
        setDistance("450");
        setFuel("30");
        setSystem("metric");
      }}
      resultText={
        valid
          ? `Mileage: ${formatNumber(mileage)} ${mileageLabel} (${formatNumber(alternate)} ${alternateLabel})`
          : ""
      }
      formula={
        <div className="space-y-2">
          <p>
            <Formula>Mileage = distance ÷ fuel consumed</Formula>
          </p>
          <p>
            <Formula>
              {alternateLabel} = (fuel ÷ distance) × 100
            </Formula>
          </p>
          <p>A higher {mileageLabel} value means better efficiency; a lower {alternateLabel} value is better.</p>
        </div>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>
                Mileage = {formatNumber(dist)} {distLabel} ÷ {formatNumber(fl)} {fuelLabel} ={" "}
                {formatNumber(mileage)} {mileageLabel}
              </>,
              <>
                {alternateLabel} = ({formatNumber(fl)} ÷ {formatNumber(dist)}) × 100 ={" "}
                {formatNumber(alternate)} {alternateLabel}
              </>,
            ]}
          />
        ) : null
      }
    />
  );
}
