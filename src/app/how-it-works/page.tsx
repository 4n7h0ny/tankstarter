import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { AFFILIATE_DISCLOSURE } from "@/lib/site";

export const metadata: Metadata = {
  title: "How TankStarter Works: Method, Sources and Limits",
  description:
    "How TankStarter checks stocking and compatibility and sizes heaters, filters and substrate, where the fish data comes from, and what it can't tell you.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <div className="wrap narrow">
      <div className="page-head">
        <div className="eyebrow">Method</div>
        <h1>How TankStarter Works</h1>
        <p className="lead">
          Everything on this site is an estimate worked out from published care guidelines. We
          have not kept or tested these fish or products ourselves. Here is how each number is
          produced, so you can judge it.
        </p>
      </div>

      <section className="sec prose" style={{ paddingTop: 18 }}>
        <h2>Stocking level</h2>
        <p>
          Each species has a stocking weight based on its adult length, adjusted for body mass and
          how much waste it makes. A slim one-inch tetra counts far less than a goldfish of the
          same length would. The weights of all your fish are added up and compared with the
          tank&apos;s capacity.
        </p>
        <p>
          Small tanks get less capacity per gallon: 70% for 5 gallons, 75% for 10 and 90% for 20.
          Water quality swings faster in a small volume, so there is less room for error. Up to 90%
          is shown as good, 90 to 100% as full, and anything above as overstocked.
        </p>
        <p>
          The &ldquo;how many per tank&rdquo; numbers on each fish page are also capped at a common
          one-per-so-many-gallons guideline for that species (for example, one nerite or mystery snail
          per 5 gallons), because waste load alone overstates how many small grazers a tank can feed.
        </p>
        <p>
          This is a rule of thumb. Real capacity also depends on filtration, live plants, how often
          you change water and how much you feed.
        </p>

        <h2>Compatibility checks</h2>
        <ul>
          <li>The tank is at least the minimum size published for each species.</li>
          <li>Schooling and social species are in a group of at least their minimum size.</li>
          <li>Every species shares a temperature range the others can live in.</li>
          <li>Known fin nippers are not paired with long-finned fish.</li>
          <li>Fish big enough to eat very small fish or dwarf shrimp are flagged.</li>
          <li>Territorial surface fish, such as bettas and gouramis, are not doubled up.</li>
        </ul>
        <p>
          Individual fish vary. A combination with no warnings can still go wrong, and some
          flagged combinations work in a large, well-planted tank.
        </p>

        <h2>Equipment sizing</h2>
        <ul>
          <li>
            <strong>Heater:</strong> 3 to 5 watts per gallon for each 10°F the water must be held
            above room temperature, rounded up to a standard heater size. Small tanks use the
            higher figure. If the room is within 2°F of the target, no heater is listed.
          </li>
          <li>
            <strong>Filter:</strong> a flow rate that turns the tank over about 5 times an hour, 4
            for fish that dislike current, and 6 for heavy waste loads.
          </li>
          <li>
            <strong>Substrate:</strong> the weight needed for a 1.5 inch layer over the
            tank&apos;s footprint, at about 100 pounds per cubic foot.
          </li>
          <li>
            <strong>Water conditioner:</strong> shown at the common strength of 1 mL per 10
            gallons. Products differ, so the label on your bottle is what counts.
          </li>
        </ul>

        <h2>Where the fish data comes from</h2>
        <p>
          Tank sizes, temperatures, group sizes and adult sizes are the ranges commonly published
          in aquarium care sheets and hobbyist references, such as Aquarium Co-Op care guides,
          Aqueon care sheets and Seriously Fish species profiles. Where sources disagree, we use the more
          cautious figure: the bigger tank and the bigger group.
        </p>
        <p>
          Tank dimensions and filled weights are the usual figures for standard glass aquariums
          and vary a little between makers.
        </p>

        <h2>What this site can&apos;t tell you</h2>
        <ul>
          <li>Whether your tank has finished cycling. Only a water test kit can.</li>
          <li>Your tap water&apos;s hardness and pH, which matter for some species.</li>
          <li>Which specific product is best. We link to Amazon searches, not to products we have tested.</li>
        </ul>

        <h2>How this site makes money</h2>
        <p>
          {AFFILIATE_DISCLOSURE} If you buy through a link here, the price is the same for you. We
          don&apos;t show prices or ratings; check Amazon for those. Recommendations come from the
          sizing rules above, not from which product pays more.
        </p>
        <p>
          <Link className="btn" href="/#builder">
            Open the tank builder
          </Link>
        </p>
      </section>
    </div>
  );
}
