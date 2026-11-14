"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Blueprint, { stockSummary } from "@/components/Blueprint";
import FishIcon from "@/components/FishIcon";
import { CATEGORY_LABELS, Category, SPECIES, Species } from "@/data/species";
import { TANK_GALLONS } from "@/data/tanks";
import { Stock, analyze, decodeTank, encodeTank } from "@/lib/stocking";

const ROOM_TEMPS = [62, 65, 68, 72, 75];
const DEFAULT_STOCK: Stock = { "neon-tetra": 6 };
type Tab = "popular" | Category;
const TABS: { id: Tab; label: string }[] = [
  { id: "popular", label: "Popular" },
  ...(Object.keys(CATEGORY_LABELS) as Category[]).map((id) => ({ id, label: CATEGORY_LABELS[id] })),
];

function metaLine(s: Species): string {
  const parts = [`${s.minGallons}+ gal`, `${s.tempF[0]}–${s.tempF[1]}°F`];
  if (s.minGroup > 1) parts.push(`groups of ${s.minGroup}+`);
  return parts.join(" · ");
}

export default function Builder() {
  const [gallons, setGallons] = useState(10);
  const [stock, setStock] = useState<Stock>(DEFAULT_STOCK);
  const [roomTemp, setRoomTemp] = useState(68);
  const [tab, setTab] = useState<Tab>("popular");
  const [copied, setCopied] = useState(false);

  // Restore a shared tank from the URL (?g=10&f=neon-tetra.6)
  useEffect(() => {
    const shared = decodeTank(window.location.search);
    if (!shared) return;
    if (TANK_GALLONS.includes(shared.gallons)) setGallons(shared.gallons);
    setStock(shared.stock);
    setRoomTemp(ROOM_TEMPS.includes(shared.roomTemp) ? shared.roomTemp : 68);
  }, []);

  // Hide the mobile "see list" bar once the blueprint itself is on screen
  const blueprintRef = useRef<HTMLDivElement>(null);
  const [blueprintVisible, setBlueprintVisible] = useState(false);
  useEffect(() => {
    const el = blueprintRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setBlueprintVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const analysis = useMemo(() => analyze(gallons, stock), [gallons, stock]);

  // Chosen fish stay listed whichever tab is open, so they can always be removed
  const visible = useMemo(() => {
    const inTab = SPECIES.filter((s) => (tab === "popular" ? s.popular : s.category === tab));
    const chosenElsewhere = SPECIES.filter((s) => (stock[s.id] ?? 0) > 0 && !inTab.includes(s));
    return [...chosenElsewhere, ...inTab];
  }, [tab, stock]);

  const change = (id: string, delta: number) =>
    setStock((prev) => {
      const next = Math.max(0, Math.min(40, (prev[id] ?? 0) + delta));
      return { ...prev, [id]: next };
    });

  const copyLink = async () => {
    const query = encodeTank(gallons, stock, roomTemp);
    const url = `${window.location.origin}/?${query}`;
    window.history.replaceState(null, "", `/?${query}`);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <>
      <div className="layout" id="builder">
        <div className="stack">
          <div className="card">
            <div className="step">
              <b>1</b>
              <h2>Tank size</h2>
            </div>
            <div className="sizes">
              {TANK_GALLONS.map((g) => (
                <button key={g} type="button" aria-pressed={g === gallons} onClick={() => setGallons(g)}>
                  {g}
                  <small>gal</small>
                </button>
              ))}
            </div>
            <label className="room">
              <span>Room temperature where the tank will sit</span>
              <select value={roomTemp} onChange={(e) => setRoomTemp(Number(e.target.value))}>
                {ROOM_TEMPS.map((t) => (
                  <option key={t} value={t}>
                    {t}°F
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="card">
            <div className="step">
              <b>2</b>
              <h2>Fish you want</h2>
            </div>
            <p className="hint">Tap + to add. We&apos;ll warn you if something doesn&apos;t fit.</p>
            <div className="tabs" role="group" aria-label="Fish categories">
              {TABS.map((t) => (
                <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>
                  {t.label}
                </button>
              ))}
            </div>
            <ul className="fish">
              {visible.map((s) => {
                const count = stock[s.id] ?? 0;
                return (
                  <li key={s.id} className={count ? "on" : undefined}>
                    <FishIcon species={s} />
                    <div className="grow">
                      <div className="name">
                        <Link href={`/fish/${s.slug}`}>{s.name}</Link>
                      </div>
                      <div className="meta">{metaLine(s)}</div>
                    </div>
                    <div className="counter">
                      <button type="button" onClick={() => change(s.id, -1)} aria-label={`Remove one ${s.name}`}>
                        −
                      </button>
                      <output>{count}</output>
                      <button
                        type="button"
                        onClick={() => change(s.id, count === 0 ? Math.max(1, s.minGroup) : 1)}
                        aria-label={count === 0 ? `Add ${s.name}` : `Add one ${s.name}`}
                      >
                        +
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            {Object.values(stock).some((n) => n > 0) && (
              <button className="more" type="button" onClick={() => setStock({})}>
                Clear all fish
              </button>
            )}
          </div>
        </div>

        <div ref={blueprintRef}>
          <Blueprint gallons={gallons} analysis={analysis} roomTemp={roomTemp} pinned>
            <button className="share" type="button" onClick={copyLink}>
              {copied ? "Link copied" : "Copy a link to this blueprint"}
            </button>
          </Blueprint>
        </div>
      </div>

      {!blueprintVisible && (
        <div className="sticky">
          <div>
            <div className="t">Your blueprint</div>
            <div className="v">
              {gallons} gal ·{" "}
              {analysis.totalAnimals ? `${analysis.percent}% ${analysis.status.toLowerCase()}` : stockSummary(analysis).toLowerCase()}
            </div>
          </div>
          <a href="#blueprint">See list</a>
        </div>
      )}
    </>
  );
}
