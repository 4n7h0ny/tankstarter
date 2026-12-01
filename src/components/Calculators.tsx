"use client";

import React, { useState } from "react";
import { conditionerMl, heaterWattsFor } from "@/lib/equipment";
import { amazonSearchUrl } from "@/lib/site";

const CUBIC_INCHES_PER_GALLON = 231;
const LBS_PER_GALLON = 8.34;

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <label className="field">
      {label}
      <input
        type="number"
        inputMode="decimal"
        value={Number.isFinite(value) ? value : ""}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(e.target.value === "" ? NaN : Number(e.target.value))}
      />
    </label>
  );
}

function BuyLink({ query, children }: { query: string; children: React.ReactNode }) {
  return (
    <a className="buy" href={amazonSearchUrl(query)} target="_blank" rel="noopener noreferrer sponsored">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export function VolumeCalculator() {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [length, setLength] = useState(20);
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(12);
  const valid = length > 0 && width > 0 && height > 0;
  const cubicInches = valid ? length * width * height * (unit === "cm" ? 1 / 16.387 : 1) : 0;
  const gallons = cubicInches / CUBIC_INCHES_PER_GALLON;
  const liters = gallons * 3.785;
  // Substrate, decor and the gap below the rim typically take up about 10-15%
  const working = gallons * 0.87;

  const switchUnit = (next: "in" | "cm") => {
    if (next === unit) return;
    const factor = next === "cm" ? 2.54 : 1 / 2.54;
    const convert = (n: number) => Math.round(n * factor * 10) / 10;
    setLength(convert(length));
    setWidth(convert(width));
    setHeight(convert(height));
    setUnit(next);
  };

  return (
    <div className="card">
      <div className="tabs" role="group" aria-label="Units">
        <button type="button" aria-pressed={unit === "in"} onClick={() => switchUnit("in")}>
          Inches → gallons
        </button>
        <button type="button" aria-pressed={unit === "cm"} onClick={() => switchUnit("cm")}>
          Centimeters → liters
        </button>
      </div>
      <div className="fields" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <NumberField label={`Length (${unit})`} value={length} onChange={setLength} step={0.1} />
        <NumberField label={`Width (${unit})`} value={width} onChange={setWidth} step={0.1} />
        <NumberField label={`Height (${unit})`} value={height} onChange={setHeight} step={0.1} />
      </div>
      <div className="result" aria-live="polite">
        {valid ? (
          <>
            <div className="big">
              {unit === "cm" ? `${liters.toFixed(1)} liters` : `${gallons.toFixed(1)} gallons`}
            </div>
            <p>
              That is {unit === "cm" ? `${gallons.toFixed(1)} US gallons` : `${liters.toFixed(1)} liters`}. About{" "}
              {unit === "cm" ? `${(working * 3.785).toFixed(1)} liters` : `${working.toFixed(1)} gallons`} of actual
              water once substrate, decor and the gap below the rim are counted. The water alone weighs about{" "}
              {unit === "cm"
                ? `${Math.round(working * 3.785)} kg`
                : `${Math.round(working * LBS_PER_GALLON)} lbs`}
              .
            </p>
          </>
        ) : (
          <p>Enter all three inside measurements.</p>
        )}
      </div>
    </div>
  );
}

export function HeaterCalculator() {
  const [gallons, setGallons] = useState(20);
  const [target, setTarget] = useState(78);
  const [room, setRoom] = useState(68);
  const valid = gallons > 0 && target > 0 && room > 0;
  const watts = valid ? heaterWattsFor(gallons, target, room) : null;
  const split = watts !== null && watts > 300;

  return (
    <div className="card">
      <div className="fields" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <NumberField label="Tank (gallons)" value={gallons} onChange={setGallons} min={1} max={300} />
        <NumberField label="Target (°F)" value={target} onChange={setTarget} min={60} max={90} />
        <NumberField label="Room (°F)" value={room} onChange={setRoom} min={40} max={90} />
      </div>
      <div className="result" aria-live="polite">
        {!valid ? (
          <p>Enter the tank size and both temperatures.</p>
        ) : watts === null ? (
          <>
            <div className="big">No heater needed</div>
            <p>The room is already within 2°F of your target. Use a thermometer to confirm it stays there overnight.</p>
          </>
        ) : (
          <>
            <div className="big">{split ? `Two ${Math.ceil(watts / 200) * 100}-watt heaters` : `${watts} watts`}</div>
            <p>
              To hold {gallons} gallons {target - room}°F above room temperature.
              {split ? " Two heaters spread the heat and give a backup if one fails." : ""}
            </p>
            <BuyLink query={`${split ? Math.ceil(watts / 200) * 100 : watts}W adjustable aquarium heater`}>
              See {split ? Math.ceil(watts / 200) * 100 : watts}W heaters on Amazon
            </BuyLink>
          </>
        )}
      </div>
    </div>
  );
}

export function WaterChangeCalculator() {
  const [gallons, setGallons] = useState(20);
  const [percent, setPercent] = useState(25);
  const valid = gallons > 0 && percent > 0 && percent <= 100;
  const change = valid ? (gallons * percent) / 100 : 0;

  return (
    <div className="card">
      <div className="fields">
        <NumberField label="Tank (gallons)" value={gallons} onChange={setGallons} min={1} max={300} />
        <NumberField label="Change (%)" value={percent} onChange={setPercent} min={1} max={100} />
      </div>
      <div className="result" aria-live="polite">
        {valid ? (
          <>
            <div className="big">{change.toFixed(1)} gallons</div>
            <p>
              Remove and replace {change.toFixed(1)} gallons ({(change * 3.785).toFixed(1)} liters).
              At the common strength of 1 mL of conditioner per 10 gallons, that is about{" "}
              {conditionerMl(change)} mL for the new water. Strengths vary, so follow your
              bottle&apos;s label.
            </p>
            <BuyLink query="aquarium gravel vacuum siphon">See gravel vacuums on Amazon</BuyLink>
          </>
        ) : (
          <p>Enter a tank size and a percentage from 1 to 100.</p>
        )}
      </div>
    </div>
  );
}
