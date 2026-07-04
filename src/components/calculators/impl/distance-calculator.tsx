"use client";

// Distance calculator — great-circle distance between two coordinates (Haversine).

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
import { formatNumber } from "@/lib/format";

const R = 6371; // Earth radius in km
const KM_TO_MI = 0.621371;

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export default function DistanceCalculator() {
  const [lat1, setLat1] = useState("40.7128");
  const [lon1, setLon1] = useState("-74.006");
  const [lat2, setLat2] = useState("34.0522");
  const [lon2, setLon2] = useState("-118.2437");

  const la1 = parseFloat(lat1);
  const lo1 = parseFloat(lon1);
  const la2 = parseFloat(lat2);
  const lo2 = parseFloat(lon2);

  const latValid = (v: number) => !isNaN(v) && v >= -90 && v <= 90;
  const lonValid = (v: number) => !isNaN(v) && v >= -180 && v <= 180;

  const lat1Err = !latValid(la1) ? "Latitude must be between −90 and 90" : undefined;
  const lat2Err = !latValid(la2) ? "Latitude must be between −90 and 90" : undefined;
  const lon1Err = !lonValid(lo1) ? "Longitude must be between −180 and 180" : undefined;
  const lon2Err = !lonValid(lo2) ? "Longitude must be between −180 and 180" : undefined;

  const valid = !lat1Err && !lat2Err && !lon1Err && !lon2Err;

  let distanceKm = 0;
  if (valid) {
    const dLat = toRad(la2 - la1);
    const dLon = toRad(lo2 - lo1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(la1)) * Math.cos(toRad(la2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    distanceKm = R * c;
  }
  const distanceMi = distanceKm * KM_TO_MI;

  const inputs = (
    <>
      <ResultGrid cols={2}>
        <NumberField id="lat1" label="Point A latitude" value={lat1} onChange={setLat1} min={-90} max={90} unit="°" error={lat1Err} />
        <NumberField id="lon1" label="Point A longitude" value={lon1} onChange={setLon1} min={-180} max={180} unit="°" error={lon1Err} />
        <NumberField id="lat2" label="Point B latitude" value={lat2} onChange={setLat2} min={-90} max={90} unit="°" error={lat2Err} />
        <NumberField id="lon2" label="Point B longitude" value={lon2} onChange={setLon2} min={-180} max={180} unit="°" error={lon2Err} />
      </ResultGrid>
    </>
  );

  const results = valid ? (
    <>
      <ResultHero
        label="Great-circle distance"
        value={`${formatNumber(distanceKm)} km`}
        sub={`${formatNumber(distanceMi)} miles`}
      />
      <ResultGrid>
        <ResultStat label="Distance (km)" value={`${formatNumber(distanceKm)} km`} highlight />
        <ResultStat label="Distance (miles)" value={`${formatNumber(distanceMi)} mi`} />
      </ResultGrid>
    </>
  ) : (
    <ResultPlaceholder>Enter valid latitude/longitude for both points.</ResultPlaceholder>
  );

  return (
    <CalcShell
      inputs={inputs}
      results={results}
      onReset={() => {
        setLat1("40.7128");
        setLon1("-74.006");
        setLat2("34.0522");
        setLon2("-118.2437");
      }}
      resultText={
        valid
          ? `Distance: ${formatNumber(distanceKm)} km (${formatNumber(distanceMi)} miles)`
          : ""
      }
      formula={
        <div className="space-y-2">
          <p>
            The Haversine formula gives the shortest distance over the Earth&apos;s surface between two points:
          </p>
          <p>
            <Formula>a = sin²(Δφ/2) + cos φ₁ · cos φ₂ · sin²(Δλ/2)</Formula>
          </p>
          <p>
            <Formula>d = 2R · atan2(√a, √(1−a))</Formula>
          </p>
          <p>where φ is latitude, λ is longitude (in radians) and R = 6371 km.</p>
        </div>
      }
      steps={
        valid ? (
          <Steps
            items={[
              <>
                Δlat = {formatNumber(la2 - la1)}°, Δlon = {formatNumber(lo2 - lo1)}°
              </>,
              <>Convert all coordinates to radians.</>,
              <>Apply the Haversine formula with R = 6371 km.</>,
              <>
                Distance = {formatNumber(distanceKm)} km = {formatNumber(distanceMi)} miles
              </>,
            ]}
          />
        ) : null
      }
      note="Assumes a spherical Earth; actual travel routes will be longer than this straight-line distance."
    />
  );
}
