import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import Builder from "@/components/Builder";
import FishIcon from "@/components/FishIcon";
import JsonLd from "@/components/JsonLd";
import { SPECIES } from "@/data/species";
import { TANKS } from "@/data/tanks";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const FAQS = [
  {
    q: "How do I know how many fish my tank can hold?",
    a: "Add your fish in the builder and watch the stocking level. It weighs each fish by its adult size and how much waste it makes, and gives small tanks less capacity per gallon because their water changes faster. Aim to stay at or under 90%.",
  },
  {
    q: "What do I need to buy to set up a fish tank?",
    a: "A tank, a filter, a heater for tropical fish, substrate, a light and lid, water conditioner, a test kit, a thermometer, a gravel vacuum and food. The builder sizes each of these for your tank and fish.",
  },
  {
    q: "Can I add fish the day I set up the tank?",
    a: "No. A new tank needs to cycle first, which means growing the bacteria that break down fish waste. This usually takes a few weeks. Use a liquid test kit to confirm ammonia and nitrite read zero before adding fish.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <div className="wrap">
        <div className="hero">
          <div className="eyebrow">Free aquarium stocking calculator</div>
          <h1>
            Plan your tank. Get the <em>exact shopping list.</em>
          </h1>
          <p>
            Pick a tank size and the fish you want. We check that they fit and get along, then size
            the heater, filter and supplies for that tank.
          </p>
        </div>
        <Builder />
      </div>

      <section className="sec">
        <div className="wrap">
          <h2>Start from a tank size</h2>
          <p className="sub">A full setup list and stocking ideas for the most common tanks.</p>
          <div className="tiles">
            {TANKS.map((t) => (
              <Link className="tile" href={`/tanks/${t.slug}`} key={t.slug}>
                <strong>{t.label}</strong>
                <span>{t.tagline}</span>
              </Link>
            ))}
            <Link className="tile" href="/tanks">
              <strong>Compare sizes</strong>
              <span>Dimensions and weights</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Fish guides</h2>
          <p className="sub">Tank size, temperature, group size and tank mates for each fish.</p>
          <div className="tiles">
            {SPECIES.filter((s) => s.popular).map((s) => (
              <Link className="tile fish-tile" href={`/fish/${s.slug}`} key={s.id}>
                <FishIcon species={s} />
                <div>
                  <strong>{s.name}</strong>
                  <span>{s.minGallons}+ gallons</span>
                </div>
              </Link>
            ))}
            <Link className="tile" href="/fish">
              <strong>All {SPECIES.length} fish</strong>
              <span>Browse every guide</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Common questions</h2>
          <div className="faq" style={{ marginTop: 14 }}>
            {FAQS.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
