import React from "react";
import { QuickPick } from "@/lib/equipment";
import { AFFILIATE_DISCLOSURE, amazonSearchUrl } from "@/lib/site";

/** Three shopping shortcuts shown near the top of a page, before the long content. */
export default function QuickPicks({ title, picks }: { title: string; picks: QuickPick[] }) {
  return (
    <section className="picks" aria-label={title}>
      <h2>{title}</h2>
      <div className="picks-grid">
        {picks.map((p) => (
          <div className="pick" key={p.label}>
            <strong>{p.label}</strong>
            <span>{p.why}</span>
            <a
              className="buy"
              href={amazonSearchUrl(p.amazonQuery)}
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              Check price <span aria-hidden="true">↗</span>
            </a>
          </div>
        ))}
      </div>
      <p className="disclosure">Paid links. {AFFILIATE_DISCLOSURE}</p>
    </section>
  );
}
