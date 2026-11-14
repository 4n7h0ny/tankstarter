import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { TANKS } from "@/data/tanks";
import { heaterWattsFor, substrateLbsFor } from "@/lib/equipment";

export const metadata: Metadata = {
  title: "Fish Tank Sizes: Dimensions, Weight & Setup Guides | TankStarter",
  description:
    "Compare standard aquarium sizes from 5 to 75 gallons: dimensions, filled weight, heater wattage and substrate, with a setup guide for each.",
  alternates: { canonical: "/tanks" },
};

export default function TanksIndexPage() {
  return (
    <div className="wrap">
      <div className="page-head">
        <div className="eyebrow">Tank sizes</div>
        <h1>Standard Fish Tank Sizes Compared</h1>
        <p className="lead">
          Dimensions and weights for the common glass aquarium sizes, with the heater and substrate
          each one needs. Pick a size for a full setup list and stocking ideas.
        </p>
      </div>

      <section className="sec" style={{ paddingTop: 18 }}>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Size</th>
                <th>Dimensions (L × W × H)</th>
                <th>Weight when full</th>
                <th>Heater for 78°F</th>
                <th>Substrate</th>
              </tr>
            </thead>
            <tbody>
              {TANKS.map((t) => (
                <tr key={t.slug}>
                  <td>
                    <Link href={`/tanks/${t.slug}`}>{t.label}</Link>
                  </td>
                  <td>
                    {t.dims[0]} × {t.dims[1]} × {t.dims[2]} in
                  </td>
                  <td>~{t.filledLbs} lbs</td>
                  <td>
                    <strong>{heaterWattsFor(t.gallons, 78, 68)} W</strong>
                  </td>
                  <td>{substrateLbsFor(t.gallons)} lbs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 12, fontSize: 13.5, color: "var(--ink-soft)" }}>
          Heater sizes assume a 68°F room. Dimensions are the usual figures for standard glass
          tanks and vary a little by maker.
        </p>
      </section>

      <section className="sec">
        <h2>Setup guides by size</h2>
        <div className="tiles" style={{ marginTop: 14 }}>
          {TANKS.map((t) => (
            <Link className="tile" href={`/tanks/${t.slug}`} key={t.slug}>
              <strong>{t.label}</strong>
              <span>{t.tagline}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
