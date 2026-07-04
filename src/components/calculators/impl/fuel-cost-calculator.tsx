"use client";

// Fuel cost calculator — estimates fuel needed and trip cost for one-way or round trips.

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
import { formatCurrency, formatNumber } from "@/lib/format";

const currencyOptions = [
  { value: "USD", label: "USD ($)" },
  { value: "EUR", label: "EUR (€)" },
  { value: "GBP", label: "GBP (£)" },
  { value: "INR", label: "INR (₹)" },
];

const unitOptions = [
  { value: "km", label: "Kilometers (km)" },
  { value: "miles", label: "Miles" },
];

const tripOptions = [
  { value: "oneway", label: "One-way" },
  { value: "round", label: "Round-trip" },
];

export default function FuelCostCalculator() {
  const [distance, setDistance] = useState("300");
  const [unit, setUnit] = useState("km");
  const [efficiency, setEfficiency] = useState("15");
  const [price, setPrice] = useState("1.5");
  const [trip, setTrip] = useState("oneway");
  const [currency, setCurrency] = useState("USD");

  const isMetric = unit === "km";
  const distLabel = isMetric ? "km" : "mi";
  const effLabel = isMetric ? "km/L" : "MPG";
  const volLabel = isMetric ? "L" : "gal";
  const priceLabel = isMetric ? `per L` : `per gal`;

  const dist = parseFloat(distance);
  const eff = parseFloat(efficiency);
  const prc = parseFloat(price);

  const valid =
    !isNaN(dist) &&
    dist > 0 &&
    !isNaN(eff) &&
    eff > 0 &&
    !isNaN(prc) &&
    prc >= 0;

  const multiplier = trip === "round" ? 2 : 1;
  const totalDistance = valid ? dist * multiplier : 0;
  const fuelNeeded = valid ? totalDistance / eff : 0;
  const totalCost = valid ? fuelNeeded * prc : 0;
  const costPerUnit = valid && totalDistance > 0 ? totalCost / totalDistance : 0;

  const inputs = (
    <>
      <NumberField
        id="distance"
        label="Trip distance"
        value={distance}
        onChange={setDistance}
        min={0}
        unit={distLabel}
      />
      <SelectField label="Distance unit" value={unit} onChange={setUnit} options={unitOptions} />
      <NumberField
        id="efficiency"
        label="Fuel efficiency"
        value={efficiency}
        onChange={setEfficiency}
        min={0}
        unit={effLabel}
      />
      <NumberField
        id="price"
        label={`Fuel price (${priceLabel})`}
        value={price}
        onChange={setPrice}
        min={0}
        unit={`${currency}/${volLabel}`}
      />
      <SelectField label="Trip type" value={trip} onChange={setTrip} options={tripOptions} />
      <SelectField label="Currency" value={currency} onChange={setCurrency} options={currencyOptions} />
    </>
  );

  const results = valid ? (
    <>
      <ResultHero
        label="Total fuel cost"
        value={formatCurrency(totalCost, currency)}
        sub={`${trip === "round" ? "Round-trip" : "One-way"} · ${formatNumber(totalDistance)} ${distLabel}`}
      />
      <ResultGrid>
        <ResultStat label="Fuel needed" value={`${formatNumber(fuelNeeded)} ${volLabel}`} highlight />
        <ResultStat
          label={`Cost per ${distLabel}`}
          value={formatCurrency(costPerUnit, currency)}
        />
        <ResultStat label="Total distance" value={`${formatNumber(totalDistance)} ${distLabel}`} />
      </ResultGrid>
    </>
  ) : (
    <ResultPlaceholder>Enter distance, efficiency and price to estimate cost.</ResultPlaceholder>
  );

  return (
    <CalcShell
      inputs={inputs}
      results={results}
      onReset={() => {
        setDistance("300");
        setUnit("km");
        setEfficiency("15");
        setPrice("1.5");
        setTrip("oneway");
        setCurrency("USD");
      }}
      resultText={
        valid
          ? `Fuel cost for ${formatNumber(totalDistance)} ${distLabel}: ${formatCurrency(totalCost, currency)} (${formatNumber(fuelNeeded)} ${volLabel})`
          : ""
      }
      formula={
        <div className="space-y-2">
          <p>
            <Formula>Fuel needed = distance ÷ efficiency</Formula>
          </p>
          <p>
            <Formula>Cost = fuel needed × price per {volLabel}</Formula>
          </p>
          <p>Round-trip doubles the distance before calculating.</p>
        </div>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>
                Total distance = {formatNumber(dist)} {distLabel} × {multiplier} ={" "}
                {formatNumber(totalDistance)} {distLabel}
              </>,
              <>
                Fuel needed = {formatNumber(totalDistance)} ÷ {formatNumber(eff)} ={" "}
                {formatNumber(fuelNeeded)} {volLabel}
              </>,
              <>
                Cost = {formatNumber(fuelNeeded)} {volLabel} × {formatCurrency(prc, currency)} ={" "}
                {formatCurrency(totalCost, currency)}
              </>,
            ]}
          />
        ) : null
      }
    />
  );
}
