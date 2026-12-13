import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Blueprint from "@/components/Blueprint";
import FishIcon from "@/components/FishIcon";
import JsonLd from "@/components/JsonLd";
import QuickPicks from "@/components/QuickPicks";
import { CATEGORY_LABELS, SPECIES, Species } from "@/data/species";
import { TANKS } from "@/data/tanks";
import { heaterWattsFor, quickPicksFor } from "@/lib/equipment";
import { breadcrumbJsonLd, faqJsonLd, pageTitle } from "@/lib/seo";
import { analyze, encodeTank, explainMaxAlone, maxAloneIn, tankMatesFor } from "@/lib/stocking";

interface PageProps {
  params: { slug: string };
}

const ROOM_TEMP = 68;
/** "Cherry shrimp" -> "Cherry Shrimp", for titles and headings. */
const titleCase = (name: string) => name.replace(/(^|\s)([a-z])/g, (_, space, letter) => space + letter.toUpperCase());
const ZONE_LABEL = { top: "Top", middle: "Middle", bottom: "Bottom", all: "All levels" };

export function generateStaticParams() {
  return SPECIES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const s = SPECIES.find((x) => x.slug === params.slug);
  if (!s) return {};
  // Search Console: these pages rank on page 1 for "how many X in a N gallon tank"
  // but got almost no clicks, so the title asks that question and the snippet
  // shows the actual numbers instead of promising them.
  const fits = TANKS.map((t) => ({ g: t.gallons, max: maxAloneIn(s, t.gallons) }))
    .filter((t) => t.max > 0)
    .slice(0, 3);
  const name = titleCase(s.name);
  const plural = titleCase(s.plural);
  const parts = fits.map((f) => `${f.g === 29 ? "29/30" : f.g}-gallon holds ${f.max}`);
  const answer =
    parts.length > 1 ? `a ${parts.slice(0, -1).join(", a ")} and a ${parts[parts.length - 1]}` : `a ${parts[0] ?? ""}`;
  const single = s.maxPerTank === 1;
  const sizeTitle = fits.map((f) => (f.g === 29 ? 30 : f.g)).join(", ");
  return {
    title: single
      ? pageTitle(`${name} Tank Size: Minimum Gallons & Tank Mates`)
      : pageTitle(`How Many ${plural} per Tank? ${sizeTitle} Gallon Chart`),
    description:
      fits.length && !single
        ? `${answer[0].toUpperCase()}${answer.slice(1)} ${s.plural}. Why those limits, the ${s.tempF[0]}–${s.tempF[1]}°F they need, safe tank mates and a setup checklist.`
        : `${name} needs a ${s.minGallons}+ gallon tank at ${s.tempF[0]}–${s.tempF[1]}°F. Safe tank mates, heater size and what to buy before you bring one home.`,
    alternates: { canonical: `/fish/${s.slug}` },
  };
}

/** Starting group for this species in a given tank: its minimum group, or one. */
function starterCount(s: Species): number {
  return Math.max(1, Math.min(s.minGroup, s.maxPerTank ?? 99));
}

export default function FishPage({ params }: PageProps) {
  const s = SPECIES.find((x) => x.slug === params.slug);
  if (!s) notFound();

  const homeTank = TANKS.find((t) => t.gallons >= s.minGallons) ?? TANKS[TANKS.length - 1];
  const starterStock = { [s.id]: starterCount(s) };
  const analysis = analyze(homeTank.gallons, starterStock);
  const mates = tankMatesFor(s, SPECIES);
  const avoid = SPECIES.filter((o) => o.id !== s.id && !mates.includes(o));
  const perTank = TANKS.map((t) => ({ tank: t, max: maxAloneIn(s, t.gallons) }));
  // People search "30 gallon" as often as "29 gallon"; the two stock the same
  const perTankAnswers = TANKS.map((t) => ({
    tank: t,
    label: t.gallons === 29 ? "29 or 30-gallon" : `${t.gallons}-gallon`,
    ...explainMaxAlone(s, t.gallons),
  }));
  const fitReason = perTankAnswers.find((p) => p.max > 0);
  const tooSmall = perTankAnswers.find((p) => p.max === 0);
  const watts = heaterWattsFor(homeTank.gallons, analysis.targetTemp, ROOM_TEMP);
  const one = s.name.toLowerCase();
  const firstFit = perTank.find((p) => p.max > 0);

  const faqs = [
    {
      q: `What size tank does a ${one} need?`,
      a: `At least ${s.minGallons} gallons${
        s.minGroup > 1 ? ` for a group of ${s.minGroup}` : ""
      }. A larger tank is more stable and gives you more choice of tank mates.`,
    },
    {
      q: `What temperature do ${s.plural} need?`,
      a: `${s.tempF[0]}–${s.tempF[1]}°F (${Math.round(((s.tempF[0] - 32) * 5) / 9)}–${Math.round(
        ((s.tempF[1] - 32) * 5) / 9
      )}°C). Keep it steady; a thermometer is more reliable than a heater's dial.`,
    },
    {
      q: `Do ${s.plural} need a heater?`,
      a: watts
        ? `Usually yes. ${s.name} does best at ${s.tempF[0]}–${s.tempF[1]}°F, which is warmer than most rooms. A ${homeTank.gallons}-gallon tank needs about ${watts} watts in a ${ROOM_TEMP}°F room.`
        : `Usually not. ${s.name} does well at ${s.tempF[0]}–${s.tempF[1]}°F, which is normal room temperature in most homes. Use a thermometer to confirm.`,
    },
    {
      q: `What fish can live with ${s.plural}?`,
      a: mates.length
        ? `Good matches include ${mates.slice(0, 6).map((m) => m.plural).join(", ")}. They share a temperature range and temperament with ${s.plural}.`
        : `${s.name} is best kept without other species.`,
    },
  ];

  return (
    <div className="wrap">
      <JsonLd
        data={faqJsonLd([
          ...perTankAnswers
            .filter((p) => p.max > 0)
            .slice(0, 3)
            .map((p) => ({
            q: `How many ${s.plural} in a ${p.label} tank?`,
            a: p.max > 0 ? `Up to ${p.max}. ${p.reason}` : `None. ${p.reason}`,
          })),
          ...faqs,
        ])}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Fish guides", path: "/fish" },
          { name: s.name, path: `/fish/${s.slug}` },
        ])}
      />
      <div className="crumbs">
        <Link href="/fish">Fish guides</Link> / {s.name}
      </div>
      <div className="page-head">
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <FishIcon species={s} large />
          <div>
            <div className="eyebrow">{CATEGORY_LABELS[s.category]}</div>
            <h1>{titleCase(s.name)}: Tank Size, How Many per Tank and Tank Mates</h1>
          </div>
        </div>
        <p className="lead">{s.summary}</p>
        {firstFit ? (
          <p className="quick-answer">
            <strong>How many {s.plural} per tank:</strong>{" "}
            {perTank
              .filter((p) => p.max > 0)
              .map((p) => `${p.max} in a ${p.tank.gallons}-gallon`)
              .join(" · ")}
            . These assume {s.plural} are the only species; add tank mates in the builder to check a mix.
          </p>
        ) : null}
        <QuickPicks title={`What you'll need for ${s.plural}`} picks={quickPicksFor(s)} />
      </div>

      <section className="sec" style={{ paddingTop: 18 }}>
        <dl className="facts">
          <div>
            <dt>Minimum tank</dt>
            <dd>{s.minGallons} gallons</dd>
          </div>
          <div>
            <dt>Temperature</dt>
            <dd>
              {s.tempF[0]}–{s.tempF[1]}°F
            </dd>
          </div>
          <div>
            <dt>Group size</dt>
            <dd>{s.minGroup > 1 ? `${s.minGroup} or more` : s.maxPerTank === 1 ? "One per tank" : "One or more"}</dd>
          </div>
          <div>
            <dt>Adult size</dt>
            <dd>
              {s.adultInches} in<small>{ZONE_LABEL[s.zone]} of the tank</small>
            </dd>
          </div>
        </dl>
        <div className="prose" style={{ marginTop: 18 }}>
          <ul>
            {s.careNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p style={{ fontSize: 13.5, color: "var(--ink-soft)" }}>
            <em>{s.scientific}</em>. Figures are commonly published care ranges; see{" "}
            <Link href="/how-it-works">how it works</Link>.
          </p>
        </div>
      </section>

      <section className="sec">
        <h2>How many {s.plural} per tank size</h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px", maxWidth: "70ch" }}>
          {fitReason ? `${fitReason.reason} ` : ""}
          {tooSmall ? `${tooSmall.reason} ` : ""}
          They assume {s.plural} are the only species in the tank; open a size in the
          builder to add tank mates.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Tank size</th>
                <th>How many {s.plural}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {perTankAnswers.map(({ tank, label, max }) => (
                <tr key={tank.slug}>
                  <td>
                    <Link href={`/tanks/${tank.slug}`}>{label} tank</Link>
                  </td>
                  <td>
                    {max > 0 ? (
                      <strong>
                        Up to {max} {max === 1 ? one : s.plural}
                      </strong>
                    ) : (
                      "None: too small"
                    )}
                  </td>
                  <td>
                    {max > 0 && (
                      <Link
                        prefetch={false}
                        rel="nofollow"
                        href={`/?${encodeTank(tank.gallons, { [s.id]: Math.min(max, Math.max(starterCount(s), 1)) }, ROOM_TEMP)}#builder`}
                      >
                        Plan this tank
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec">
        <h2>
          What you need for {s.maxPerTank === 1 || s.minGroup === 1 ? `a ${one}` : s.plural} in a {homeTank.gallons}-gallon tank
        </h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
          A starting setup: {starterCount(s)} {starterCount(s) === 1 ? one : s.plural} in the smallest standard tank that suits them.
        </p>
        <div className="narrow">
          <Blueprint gallons={homeTank.gallons} analysis={analysis} roomTemp={ROOM_TEMP} />
        </div>
      </section>

      <section className="sec">
        <h2>{s.name} tank mates</h2>
        {mates.length > 0 ? (
          <>
            <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
              These share a temperature range and temperament with {s.plural}, with no warnings from our checks.
            </p>
            <div className="chips">
              {mates.map((m) => (
                <Link key={m.id} href={`/fish/${m.slug}`}>
                  {m.name}
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 0" }}>
            {s.name} is best kept without other species.
          </p>
        )}
        {avoid.length > 0 && (
          <p style={{ marginTop: 16, color: "var(--ink-soft)", fontSize: 14.5 }}>
            <strong>Use caution with:</strong> {avoid.map((a) => a.name.toLowerCase()).join(", ")}. Add
            them in the builder to see why.
          </p>
        )}
      </section>

      <section className="sec">
        <div className="callout">
          <h2>Plan a tank around {s.plural}</h2>
          <p>Add tank mates, check the stocking level and get the equipment sized for your tank.</p>
          <Link className="btn" prefetch={false} rel="nofollow" href={`/?${encodeTank(homeTank.gallons, starterStock, ROOM_TEMP)}#builder`}>
            Open the tank builder
          </Link>
        </div>
      </section>

      <section className="sec">
        <h2>{s.name} questions</h2>
        <div className="faq" style={{ marginTop: 14 }}>
          {faqs.map((f) => (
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
