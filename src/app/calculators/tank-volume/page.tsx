import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { VolumeCalculator } from "@/components/Calculators";
import { TANKS } from "@/data/tanks";

export const metadata: Metadata = {
  title: "Aquarium Volume Calculator: Gallons or Liters | TankStarter",
  description:
    "Work out how many gallons or liters a rectangular fish tank holds from its length, width and height in inches or cm, plus the real water volume and weight.",
  alternates: { canonical: "/calculators/tank-volume" },
};

export default function TankVolumePage() {
  return (
    <div className="wrap narrow">
      <div className="crumbs">
        <Link href="/calculators">Calculators</Link> / Tank volume
      </div>
      <div className="page-head">
        <h1>Fish Tank Volume Calculator</h1>
        <p className="lead">
          Measure the inside of a rectangular tank in inches or centimeters to find how many gallons or
          liters it holds.
        </p>
      </div>
      <section className="sec" style={{ paddingTop: 18 }}>
        <VolumeCalculator />
      </section>
      <section className="sec prose">
        <h2>How it works</h2>
        <p>
          Volume in US gallons is length × width × height in inches, divided by 231. A tank sold as
          &ldquo;10 gallons&rdquo; is measured to the brim with nothing in it, so the water you
          actually keep is usually 10 to 15 percent less once substrate, decorations and the gap
          below the rim are counted.
        </p>
        <p>
          Use the real water figure when dosing water conditioner or medication, and the full
          figure when checking what your stand has to carry.
        </p>
        <h2>Standard tank sizes</h2>
        <ul>
          {TANKS.map((t) => (
            <li key={t.slug}>
              <Link href={`/tanks/${t.slug}`}>{t.label}</Link>: {t.dims[0]} × {t.dims[1]} × {t.dims[2]} inches
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
