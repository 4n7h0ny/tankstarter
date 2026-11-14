import React from "react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aquarium Calculators: Volume, Heater, Water Change | TankStarter",
  description:
    "Free aquarium calculators: tank volume from dimensions, heater wattage, and water change amounts, plus a full tank builder.",
  alternates: { canonical: "/calculators" },
};

const TOOLS = [
  { href: "/#builder", name: "Tank builder", text: "Check stocking and get a sized shopping list" },
  { href: "/calculators/tank-volume", name: "Tank volume", text: "Gallons from length, width and height" },
  { href: "/calculators/heater-size", name: "Heater size", text: "Watts for your tank and room" },
  { href: "/calculators/water-change", name: "Water change", text: "Gallons to change and conditioner dose" },
];

export default function CalculatorsPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <div className="eyebrow">Calculators</div>
        <h1>Aquarium Calculators</h1>
        <p className="lead">Quick answers for the numbers that come up when setting up and running a tank.</p>
      </div>
      <section className="sec" style={{ paddingTop: 18 }}>
        <div className="tiles">
          {TOOLS.map((t) => (
            <Link className="tile" href={t.href} key={t.href}>
              <strong>{t.name}</strong>
              <span>{t.text}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
