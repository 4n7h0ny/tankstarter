import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Blueprint from "@/components/Blueprint";
import JsonLd from "@/components/JsonLd";
import QuickPicks from "@/components/QuickPicks";
import { SPECIES, SPECIES_BY_ID } from "@/data/species";
import { TANKS } from "@/data/tanks";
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

export function generateMetadata({ params }: PageProps): Metadata {
  const tank = TANKS.find((t) => t.slug === params.size);
  if (!tank) return {};
  return {
    title: pageTitle(`${tank.gallons} Gallon Fish Tank Dimensions, Weight & Setup`),
    description: `A standard ${tank.gallons}-gallon tank is ${tank.dims[0]} × ${tank.dims[1]} × ${tank.dims[2]} inches and weighs about ${tank.filledLbs} lbs full. Heater, filter and substrate sizes, plus stocking ideas.`,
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
      q: `What are the dimensions of a ${g}-gallon fish tank?`,
      a: `A standard ${g}-gallon glass tank is ${L} inches long, ${W} inches wide and ${H} inches tall (${cm(L)} × ${cm(W)} × ${cm(H)} cm). Sizes vary by about an inch between makers, so measure before buying a stand or lid.`,
    },
    {
      q: `How many fish can I put in a ${g}-gallon tank?`,
      a: `It depends on the fish. As examples, a ${g}-gallon tank comfortably holds ${fits
        .filter((f) => f.species.popular)
        .slice(0, 3)
        .map((f) => `${f.max} ${f.max === 1 ? f.species.name.toLowerCase() : f.species.plural}`)
        .join(", or ")} if kept alone. Mixed tanks hold fewer of each. The builder shows the stocking level for any combination.`,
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
    {
      q: `How much does a ${g}-gallon tank weigh?`,
      a: `About ${tank.filledLbs} pounds when filled with water, substrate and equipment. Standard dimensions are ${tank.dims[0]} × ${tank.dims[1]} × ${tank.dims[2]} inches.`,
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
        <h1>{g}-Gallon Fish Tank: Dimensions, Setup and What Fits</h1>
        <p className="quick-answer">
          <strong>{g}-gallon tank dimensions:</strong> {L} × {W} × {H} inches ({cm(L)} × {cm(W)} ×{" "}
          {cm(H)} cm), length × width × height. Holds {g} US gallons ({liters} liters) and weighs about{" "}
          {tank.filledLbs} lbs when full.
        </p>
        <QuickPicks title={`Shopping for a ${g}-gallon tank?`} picks={tankPicksFor(g)} />
        <p className="lead">{tank.intro}</p>
      </div>

      <section className="sec" style={{ paddingTop: 18 }}>
        <dl className="facts">
          <div>
            <dt>Dimensions</dt>
            <dd>
              {tank.dims[0]} × {tank.dims[1]} × {tank.dims[2]} in<small>length × width × height</small>
            </dd>
          </div>
          <div>
            <dt>Weight when full</dt>
            <dd>
              ~{tank.filledLbs} lbs<small>water, substrate, gear</small>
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
        <h2>{ideas.length} stocking ideas for a {g}-gallon tank</h2>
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
              <Link className="btn ghost" href={`/?${encodeTank(g, idea.stock, ROOM_TEMP)}#builder`}>
                Open in the builder
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <h2>Shopping list for a {g}-gallon tank</h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
          Sized for the &ldquo;{featured.name}&rdquo; idea above. Change the fish in the builder and
          the list updates.
        </p>
        <div className="narrow">
          <Blueprint gallons={g} analysis={featured.analysis} roomTemp={ROOM_TEMP} />
        </div>
      </section>

      <section className="sec">
        <h2>Fish that fit a {g}-gallon tank</h2>
        <p className="sub" style={{ color: "var(--ink-soft)", margin: "6px 0 16px" }}>
          The most of each you could keep if it were the only species in the tank.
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
