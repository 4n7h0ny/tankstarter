import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Blueprint from "@/components/Blueprint";
import JsonLd from "@/components/JsonLd";
import QuickPicks from "@/components/QuickPicks";
import { SPECIES, SPECIES_BY_ID } from "@/data/species";
import { TANKS, TankSize } from "@/data/tanks";
import { buildShoppingList, substrateLbsFor, tankPicksFor } from "@/lib/equipment";
import { breadcrumbJsonLd, faqJsonLd, pageTitle } from "@/lib/seo";
import { analyze, encodeTank, maxAloneIn, stockFromPairs } from "@/lib/stocking";

interface PageProps {
  params: { size: string };
}

const ROOM_TEMP = 68;

export function generateStaticParams() {
  return TANKS.map((t) => ({ size: t.slug }));
}

/** "6 neon tetras, 5 cherry shrimp and 1 nerite snail" */
function describeStock(gallons: number, pairs: [string, number][]): string {
  const parts = analyze(gallons, stockFromPairs(pairs)).picks.map(
    (p) => `${p.count} ${p.count === 1 ? p.species.name.toLowerCase() : p.species.plural}`
  );
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : parts[0];
}

/** Popular species that fit, as "6 neon tetras, 5 guppies or 3 platies". */
function popularFits(tank: TankSize): string {
  // Schooling and group fish only: "1 betta" is true of every tank and says nothing about size
  const candidates = SPECIES.filter((s) => s.kind === "fish" && !s.maxPerTank);
  const fits = [...candidates.filter((s) => s.popular), ...candidates.filter((s) => !s.popular)]
    .map((s) => ({ s, max: maxAloneIn(s, tank.gallons) }))
    .filter((f) => f.max > 0)
    .slice(0, 3)
    .map((f) => `${f.max} ${f.max === 1 ? f.s.name.toLowerCase() : f.s.plural}`);
  return fits.length > 1 ? `${fits.slice(0, -1).join(", ")} or ${fits[fits.length - 1]}` : fits[0] ?? "";
}

export function generateMetadata({ params }: PageProps): Metadata {
  const tank = TANKS.find((t) => t.slug === params.size);
  if (!tank) return {};
  return {
    title: pageTitle(`${tank.gallons} Gallon Fish Tank: Best Fish, Stocking Ideas & Setup`),
    description: `Best fish for a ${tank.gallons}-gallon tank, with ${tank.ideas.length} stocking ideas that pass compatibility checks, how many of each fish it holds, and the heater, filter and supplies to buy.`,
    alternates: { canonical: `/tanks/${tank.slug}` },
  };
}

export default function TankSizePage({ params }: PageProps) {
  const tank = TANKS.find((t) => t.slug === params.size);
  if (!tank) notFound();

  const g = tank.gallons;
  const ideas = tank.ideas.map((idea) => {
    const stock = stockFromPairs(idea.stock);
    return { ...idea, stock, analysis: analyze(g, stock) };
  });
  const featured = ideas[0];
  const list = buildShoppingList(g, featured.analysis, ROOM_TEMP);
  const fits = SPECIES.map((s) => ({ species: s, max: maxAloneIn(s, g) })).filter((f) => f.max > 0);
  const tooBig = SPECIES.filter((s) => s.minGallons > g);

  const [L, W, H] = tank.dims;
  const cm = (inches: number) => Math.round(inches * 2.54);
  const liters = Math.round(g * 3.785);
  const faqs = [
    {
      q: `What are the best fish for a ${g}-gallon tank?`,
      a: `Good options include ${fits
        .filter((f) => f.species.kind === "fish")
        .slice(0, 6)
        .map((f) => f.species.plural)
        .join(", ")}. One combination that passes our compatibility checks is ${describeStock(g, tank.ideas[0].stock)}.`,
    },
    {
      q: `How many fish can I put in a ${g}-gallon tank?`,
      a: `It depends on the fish. As examples, a ${g}-gallon tank comfortably holds ${popularFits(
        tank
      )} if kept as the only species. Mixed tanks hold fewer of each. The builder shows the stocking level for any combination.`,
    },
    {
      q: `What do I need to set up a ${g}-gallon fish tank?`,
      a: `The tank, a filter rated for at least ${list.filterGph} gallons per hour, ${
        list.heaterWatts ? `a ${list.heaterWatts}-watt heater for tropical fish, ` : ""
      }about ${substrateLbsFor(g)} lbs of gravel or sand, a light and lid, water conditioner, a test kit, a thermometer and a gravel vacuum. Let the tank cycle for a few weeks before adding fish.`,
    },
    {
      q: `What are the dimensions of a ${g}-gallon fish tank?`,
      a: `A standard ${g}-gallon glass tank is ${L} inches long, ${W} inches wide and ${H} inches tall (${cm(L)} × ${cm(W)} × ${cm(H)} cm). ${
        tank.variantNote ? `${tank.variantNote} ` : ""
      }Sizes vary by about an inch between makers, so measure before buying a stand or lid.`,
    },
    {
      q: `How much does a ${g}-gallon fish tank weigh?`,
      a: `About ${tank.emptyLbs} pounds empty and about ${tank.filledLbs} pounds when filled with water, substrate and equipment. Water alone weighs about 8.3 pounds per gallon.`,
    },
    {
      q: `What size heater does a ${g}-gallon tank need?`,
      a: list.heaterWatts
        ? `About ${list.heaterWatts} watts to hold ${featured.analysis.targetTemp}°F in a ${ROOM_TEMP}°F room. A colder room or warmer target needs more.`
        : `Many ${g}-gallon setups need no heater at room temperature, but tropical fish that want 76°F or more will.`,
    },
    {
      q: `What size filter does a ${g}-gallon tank need?`,
      a: `Look for a filter rated for at least ${list.filterGph} gallons per hour, which turns the tank over about ${Math.round(list.filterGph / g)} times an hour. Go higher for messy fish such as goldfish or plecos.`,
    },
  ];

  return (
    <div className="wrap">
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Tank sizes", path: "/tanks" },
          { name: `${tank.label} setup`, path: `/tanks/${tank.slug}` },
        ])}
      />
      <div className="crumbs">
        <Link href="/tanks">Tank sizes</Link> / {tank.label}
      </div>
      <div className="page-head">
        <div className="eyebrow">{tank.tagline}</div>
        <h1>{g}-Gallon Fish Tank: Best Fish, Stocking Ideas and Setup</h1>
        <p className="quick-answer">
          <strong>What fits in a {g}-gallon tank:</strong> about {popularFits(tank)} as a single
          species, or a mix such as {describeStock(g, tank.ideas[0].stock)}. The tank measures {L} ×{" "}
          {W} × {H} inches and weighs about {tank.filledLbs} lbs full.
        </p>
        <p className="lead">{tank.intro}</p>
      </div>

      <section className="sec" style={{ paddingTop: 18 }}>
        <h2>Best fish for a {g}-gallon tank: {ideas.length} stocking ideas</h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
          Each one passes our checks for tank size, group size, temperature and temperament. Open
          one in the builder to adjust it.
        </p>
        <div className="ideas">
          {ideas.map((idea) => (
            <div className="idea" key={idea.name}>
              <h3>{idea.name}</h3>
              <p>{idea.note}</p>
              <ul>
                {idea.analysis.picks.map((p) => (
                  <li key={p.species.id}>
                    {p.count} × <Link href={`/fish/${p.species.slug}`}>{p.species.name}</Link>
                  </li>
                ))}
              </ul>
              <div className="level">
                {idea.analysis.percent}% stocked · {idea.analysis.targetTemp}°F
              </div>
              <Link className="btn ghost" prefetch={false} rel="nofollow" href={`/?${encodeTank(g, idea.stock, ROOM_TEMP)}#builder`}>
                Open in the builder
              </Link>
            </div>
          ))}
        </div>
        <QuickPicks title={`Shopping for a ${g}-gallon tank?`} picks={tankPicksFor(g)} />
      </section>

      <section className="sec">
        <h2>How many fish can a {g}-gallon tank hold?</h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
          The most of each you could keep if it were the only species in the tank. A mixed tank
          holds fewer of each.
        </p>
        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Fish</th>
                <th>Kept alone, up to</th>
                <th>Group size</th>
                <th>Temperature</th>
              </tr>
            </thead>
            <tbody>
              {fits.map(({ species: s, max }) => (
                <tr key={s.id}>
                  <td>
                    <Link href={`/fish/${s.slug}`}>{s.name}</Link>
                  </td>
                  <td>
                    <strong>{max}</strong>
                  </td>
                  <td>{s.minGroup > 1 ? `${s.minGroup} or more` : s.maxPerTank === 1 ? "One per tank" : "One or more"}</td>
                  <td>
                    {s.tempF[0]}–{s.tempF[1]}°F
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {tooBig.length > 0 && (
          <p style={{ marginTop: 14, color: "var(--ink-soft)", fontSize: 14.5 }}>
            <strong>Too big for {g} gallons:</strong>{" "}
            {tooBig.map((s, i) => (
              <React.Fragment key={s.id}>
                {i > 0 && ", "}
                <Link href={`/fish/${s.slug}`}>{s.name.toLowerCase()}</Link> ({s.minGallons}+ gal)
              </React.Fragment>
            ))}
            .
          </p>
        )}
      </section>

      <section className="sec">
        <h2>{g}-gallon tank dimensions and weight</h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
          A standard {g}-gallon glass tank is {L} × {W} × {H} inches ({cm(L)} × {cm(W)} × {cm(H)} cm),
          length × width × height, and holds {liters} liters.{tank.variantNote ? ` ${tank.variantNote}` : ""}
        </p>
        <dl className="facts">
          <div>
            <dt>Dimensions</dt>
            <dd>
              {L} × {W} × {H} in<small>length × width × height</small>
            </dd>
          </div>
          <div>
            <dt>Weight</dt>
            <dd>
              ~{tank.filledLbs} lbs full<small>about {tank.emptyLbs} lbs empty</small>
            </dd>
          </div>
          <div>
            <dt>Heater</dt>
            <dd>
              {list.heaterWatts ? `${list.heaterWatts} watts` : "Often none"}
              <small>for {featured.analysis.targetTemp}°F in a 68°F room</small>
            </dd>
          </div>
          <div>
            <dt>Substrate</dt>
            <dd>
              {substrateLbsFor(g)} lbs<small>for a 1.5 inch layer</small>
            </dd>
          </div>
        </dl>
      </section>

      <section className="sec">
        <h2>What you need to set up a {g}-gallon tank</h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
          Sized for the &ldquo;{featured.name}&rdquo; idea above. Change the fish in the builder and
          the list updates.
        </p>
        <div className="narrow">
          <Blueprint gallons={g} analysis={featured.analysis} roomTemp={ROOM_TEMP} />
        </div>
      </section>

      <section className="sec">
        <h2>{g}-gallon tank questions</h2>
        <div className="faq" style={{ marginTop: 14 }}>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <h2>Other tank sizes</h2>
        <div className="chips" style={{ marginTop: 12 }}>
          {TANKS.filter((t) => t.slug !== tank.slug).map((t) => (
            <Link key={t.slug} href={`/tanks/${t.slug}`}>
              {t.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

// Fail the build if a stocking idea breaks our own rules
for (const tank of TANKS) {
  for (const idea of tank.ideas) {
    const result = analyze(tank.gallons, stockFromPairs(idea.stock));
    const bad = result.notes.filter((n) => n.level !== "info");
    if (bad.length || result.percent > 100 || idea.stock.some(([id]) => !SPECIES_BY_ID[id])) {
      throw new Error(
        `Stocking idea "${idea.name}" (${tank.gallons} gal) fails checks: ${result.percent}% ${bad.map((n) => n.text).join(" | ")}`
      );
    }
  }
}
