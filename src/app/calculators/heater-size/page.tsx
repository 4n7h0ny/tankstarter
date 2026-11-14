import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { HeaterCalculator } from "@/components/Calculators";
import JsonLd from "@/components/JsonLd";
import { TANKS } from "@/data/tanks";
import { heaterWattsFor } from "@/lib/equipment";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aquarium Heater Size Calculator (Watts by Gallons) | TankStarter",
  description:
    "Find the heater wattage for your fish tank from its size, your room temperature and the water temperature your fish need.",
  alternates: { canonical: "/calculators/heater-size" },
};

const FAQS = [
  {
    q: "How many watts per gallon does an aquarium heater need?",
    a: "The common guideline is 3 to 5 watts per gallon to hold the water about 10°F above room temperature. Small tanks lose heat faster for their size, so they sit at the high end; large tanks sit at the low end.",
  },
  {
    q: "Is it bad to use a heater that is too big?",
    a: "A modestly oversized heater simply switches on less often. A heater far too powerful for the tank is a risk if its thermostat sticks on, because it can overheat a small tank quickly. Stay close to the recommended size.",
  },
  {
    q: "When should I use two heaters?",
    a: "On tanks of about 55 gallons and up, two smaller heaters at opposite ends heat more evenly, and one keeps the tank safe if the other fails.",
  },
];

export default function HeaterSizePage() {
  return (
    <div className="wrap narrow">
      <JsonLd data={faqJsonLd(FAQS)} />
      <div className="crumbs">
        <Link href="/calculators">Calculators</Link> / Heater size
      </div>
      <div className="page-head">
        <h1>Aquarium Heater Size Calculator</h1>
        <p className="lead">
          Enter your tank size, the temperature your fish need and the temperature of the room.
        </p>
      </div>
      <section className="sec" style={{ paddingTop: 18 }}>
        <HeaterCalculator />
      </section>
      <section className="sec">
        <h2>Heater size chart</h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
          Wattage for the standard tank sizes at three room temperatures, for a 78°F tank.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Tank</th>
                <th>62°F room</th>
                <th>68°F room</th>
                <th>72°F room</th>
              </tr>
            </thead>
            <tbody>
              {TANKS.map((t) => (
                <tr key={t.slug}>
                  <td>
                    <Link href={`/tanks/${t.slug}`}>{t.label}</Link>
                  </td>
                  {[62, 68, 72].map((room) => (
                    <td key={room}>
                      <strong>{heaterWattsFor(t.gallons, 78, room)} W</strong>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="sec">
        <h2>Heater questions</h2>
        <div className="faq" style={{ marginTop: 14 }}>
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
