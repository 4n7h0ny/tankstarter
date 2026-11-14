import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import FishIcon from "@/components/FishIcon";
import { CATEGORY_LABELS, Category, SPECIES } from "@/data/species";

export const metadata: Metadata = {
  title: "Freshwater Fish Guides: Tank Size & Tank Mates | TankStarter",
  description: `Tank size, temperature, group size and compatible tank mates for ${SPECIES.length} popular freshwater aquarium fish, shrimp and snails.`,
  alternates: { canonical: "/fish" },
};

export default function FishIndexPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <div className="eyebrow">Fish guides</div>
        <h1>Freshwater Fish: Tank Size and Tank Mates</h1>
        <p className="lead">
          The basics for {SPECIES.length} popular freshwater fish, shrimp and snails: how big a tank
          each needs, how many to keep, what temperature, and what they can live with.
        </p>
      </div>

      {(Object.keys(CATEGORY_LABELS) as Category[]).map((category) => (
        <section className="sec" key={category} style={{ paddingTop: 18 }}>
          <h2>{CATEGORY_LABELS[category]}</h2>
          <div className="tiles three" style={{ marginTop: 14 }}>
            {SPECIES.filter((s) => s.category === category).map((s) => (
              <Link className="tile fish-tile" href={`/fish/${s.slug}`} key={s.id}>
                <FishIcon species={s} />
                <div>
                  <strong>{s.name}</strong>
                  <span>
                    {s.minGallons}+ gal · {s.tempF[0]}–{s.tempF[1]}°F
                    {s.minGroup > 1 ? ` · ${s.minGroup}+` : ""}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
