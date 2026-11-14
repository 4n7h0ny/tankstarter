import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { WaterChangeCalculator } from "@/components/Calculators";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Aquarium Water Change Calculator | TankStarter",
  description:
    "Work out how many gallons to remove for a 10%, 25% or 50% water change, and roughly how much water conditioner the new water needs.",
  alternates: { canonical: "/calculators/water-change" },
};

const FAQS = [
  {
    q: "How much water should I change in my fish tank?",
    a: "For most freshwater tanks, about 25% once a week. Heavily stocked tanks and tanks with messy fish such as goldfish do better with larger or more frequent changes.",
  },
  {
    q: "Do I need to treat tap water before adding it?",
    a: "Yes. Tap water usually contains chlorine or chloramine, which harm fish and the bacteria in your filter. Add water conditioner to the new water, following the dose on the bottle.",
  },
  {
    q: "Should the new water match the tank temperature?",
    a: "Yes, as closely as you reasonably can. Aim for within a couple of degrees to avoid stressing the fish.",
  },
];

export default function WaterChangePage() {
  return (
    <div className="wrap narrow">
      <JsonLd data={faqJsonLd(FAQS)} />
      <div className="crumbs">
        <Link href="/calculators">Calculators</Link> / Water change
      </div>
      <div className="page-head">
        <h1>Aquarium Water Change Calculator</h1>
        <p className="lead">Enter your tank size and the percentage you want to change.</p>
      </div>
      <section className="sec" style={{ paddingTop: 18 }}>
        <WaterChangeCalculator />
      </section>
      <section className="sec">
        <h2>Water change questions</h2>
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
