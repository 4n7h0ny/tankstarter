import React from "react";
import ShoppingRows from "@/components/ShoppingRows";
import { buildShoppingList } from "@/lib/equipment";
import { AFFILIATE_DISCLOSURE } from "@/lib/site";
import { Analysis } from "@/lib/stocking";

const BAR_COLOR: Record<Analysis["status"], string> = {
  Empty: "var(--ok)",
  "Lightly stocked": "var(--ok)",
  Good: "var(--ok)",
  Full: "#d98a00",
  Overstocked: "var(--coral)",
};

export function stockSummary(analysis: Analysis): string {
  return analysis.picks.length
    ? analysis.picks.map((p) => `${p.count} ${p.count === 1 ? p.species.name.toLowerCase() : p.species.plural}`).join(" · ")
    : "No fish added yet";
}

/** The result card: stocking check on top, sized shopping list below. */
export default function Blueprint({
  gallons,
  analysis,
  roomTemp,
  pinned,
  children,
}: {
  gallons: number;
  analysis: Analysis;
  roomTemp: number;
  pinned?: boolean;
  /** Extra controls rendered under the list (e.g. the share button). */
  children?: React.ReactNode;
}) {
  const list = buildShoppingList(gallons, analysis, roomTemp);
  const hasWarnings = analysis.notes.some((n) => n.level !== "info");

  return (
    <div className={`card blueprint${pinned ? " pinned" : ""}`} id="blueprint">
      <div className="bp-head">
        <div className="eyebrow">Your blueprint</div>
        <h2>{gallons}-gallon tank</h2>
        <div className="bp-sub">{stockSummary(analysis)}</div>
        <div className="meter">
          <div className="meter-top">
            <span>Stocking level</span>
            <strong>
              {analysis.totalAnimals ? `${analysis.percent}% · ${analysis.status}` : "Add fish to check"}
            </strong>
          </div>
          <div className="bar">
            <i style={{ width: `${Math.min(analysis.percent, 100)}%`, background: BAR_COLOR[analysis.status] }} />
          </div>
        </div>
        <ul className="notes">
          {analysis.totalAnimals > 0 && !hasWarnings && (
            <li className="good">
              These fit a {gallons}-gallon tank and get along. Aim for about {analysis.targetTemp}°F.
            </li>
          )}
          {analysis.notes.map((note) => (
            <li key={note.text} className={note.level}>
              {note.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="bp-body">
        <h3 className="group-title">Equipment, sized for this tank</h3>
        <ShoppingRows items={list.equipment} />
        {list.heaterWatts === null && (
          <p className="disclosure" style={{ marginTop: 4 }}>
            No heater needed: these do well at about {analysis.targetTemp}°F and your room is {roomTemp}°F.
          </p>
        )}
        <h3 className="group-title">Starter supplies</h3>
        <ShoppingRows items={list.supplies} />
        {children}
        <p className="disclosure">
          Paid links. {AFFILIATE_DISCLOSURE} Sizes are estimates from published care guidelines, not
          hands-on testing.
        </p>
      </div>
    </div>
  );
}
