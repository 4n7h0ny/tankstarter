import React from "react";
import Link from "next/link";
import { SPECIES } from "@/data/species";
import { TANKS } from "@/data/tanks";
import { AFFILIATE_DISCLOSURE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap cols">
        <div>
          <strong className="brand">TankStarter</strong>
          <p>
            A free planning tool for freshwater aquariums. Recommendations are estimates based on
            published care guidelines, not hands-on testing. Always check the needs of the specific
            fish you buy.
          </p>
          <p>{AFFILIATE_DISCLOSURE} Links to Amazon are paid links.</p>
        </div>
        <div>
          <h4>Tank sizes</h4>
          <ul>
            {TANKS.map((t) => (
              <li key={t.slug}>
                <Link href={`/tanks/${t.slug}`}>{t.label} setup</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Popular fish</h4>
          <ul>
            {SPECIES.filter((s) => s.popular).map((s) => (
              <li key={s.id}>
                <Link href={`/fish/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/fish">All fish guides</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Tools</h4>
          <ul>
            <li>
              <Link href="/#builder">Tank builder</Link>
            </li>
            <li>
              <Link href="/calculators/tank-volume">Tank volume calculator</Link>
            </li>
            <li>
              <Link href="/calculators/heater-size">Heater size calculator</Link>
            </li>
            <li>
              <Link href="/calculators/water-change">Water change calculator</Link>
            </li>
            <li>
              <Link href="/how-it-works">How it works</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy policy</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
