import React from "react";
import { Species } from "@/data/species";

/** Simple coloured icon: a fish, shrimp or snail on a tinted circle. */
export default function FishIcon({ species, large }: { species: Species; large?: boolean }) {
  const [bg, body] = species.colors;
  const scale = large ? 1.7 : 1;
  return (
    <span className={`swatch${large ? " lg" : ""}`} style={{ background: bg }} aria-hidden="true">
      {species.kind === "snail" ? (
        <svg width={24 * scale} height={18 * scale} viewBox="0 0 24 18">
          <circle cx="14" cy="9" r="7" fill={body} />
          <circle cx="14" cy="9" r="3.2" fill="none" stroke="#fff" strokeWidth="1.4" />
          <path d="M1 16 h17 q3 0 3 -3" fill="none" stroke={body} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ) : species.kind === "shrimp" ? (
        <svg width={24 * scale} height={16 * scale} viewBox="0 0 24 16">
          <path d="M3 9 q5 -8 13 -4 q5 3 2 8 q-3 -4 -7 -2 q-5 2 -8 -2z" fill={body} />
          <path d="M16 5 q4 -3 7 -4 M16 6 q4 -1 7 0" fill="none" stroke={body} strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="15" cy="6.5" r="0.9" fill="#fff" />
        </svg>
      ) : (
        <svg width={24 * scale} height={16 * scale} viewBox="0 0 24 16">
          <path d="M1 8 q7 -8 14 0 q-7 8 -14 0z M15 8 l7 -5 v10z" fill={body} />
          <circle cx="5.5" cy="7" r="1.1" fill="#fff" />
        </svg>
      )}
    </span>
  );
}
