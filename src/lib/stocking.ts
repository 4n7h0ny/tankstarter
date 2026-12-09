import { SPECIES_BY_ID, Species } from "@/data/species";

export type Stock = Record<string, number>;

export interface Note {
  level: "problem" | "caution" | "info";
  text: string;
}

export interface Analysis {
  picks: { species: Species; count: number }[];
  totalAnimals: number;
  loadPoints: number;
  capacityPoints: number;
  percent: number;
  status: "Empty" | "Lightly stocked" | "Good" | "Full" | "Overstocked";
  notes: Note[];
  /** Temperature range every chosen species tolerates, or null when there is no overlap. */
  tempRange: [number, number] | null;
  /** Temperature to aim for, in °F. */
  targetTemp: number;
  lowFlow: boolean;
  prefersSand: boolean;
  heavyWaste: boolean;
}

const DEFAULT_TEMP = 78;

/**
 * Small tanks are less stable, so they get less usable capacity per gallon.
 * Capacity is in the same units as Species.load.
 */
export function capacityFor(gallons: number): number {
  const factor = gallons <= 5 ? 0.7 : gallons <= 10 ? 0.75 : gallons <= 20 ? 0.9 : 1;
  return gallons * factor;
}

function statusFor(percent: number, total: number): Analysis["status"] {
  if (total === 0) return "Empty";
  if (percent > 100) return "Overstocked";
  if (percent > 90) return "Full";
  if (percent < 40) return "Lightly stocked";
  return "Good";
}

const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function analyze(gallons: number, stock: Stock): Analysis {
  const picks = Object.entries(stock)
    .filter(([id, count]) => count > 0 && SPECIES_BY_ID[id])
    .map(([id, count]) => ({ species: SPECIES_BY_ID[id], count }));

  const totalAnimals = picks.reduce((n, p) => n + p.count, 0);
  const loadPoints = picks.reduce((n, p) => n + p.species.load * p.count, 0);
  const capacityPoints = capacityFor(gallons);
  const percent = Math.round((loadPoints / capacityPoints) * 100);
  const notes: Note[] = [];

  // Per-species checks
  for (const { species: s, count } of picks) {
    if (gallons < s.minGallons) {
      notes.push({
        level: "problem",
        text: `${cap(s.plural)} need a tank of at least ${s.minGallons} gallons.`,
      });
    }
    if (s.maxPerTank && count > s.maxPerTank) {
      notes.push({ level: "problem", text: s.maxReason ?? `Keep at most ${s.maxPerTank} per tank.` });
    } else if (count < s.minGroup) {
      notes.push({
        level: "caution",
        text: `${cap(s.plural)} do best in a group of ${s.minGroup} or more. You have ${count}.`,
      });
    }
  }

  // Temperature overlap
  let tempRange: [number, number] | null = null;
  if (picks.length) {
    const lo = Math.max(...picks.map((p) => p.species.tempF[0]));
    const hi = Math.min(...picks.map((p) => p.species.tempF[1]));
    if (lo <= hi) {
      tempRange = [lo, hi];
    } else {
      const coolest = picks.reduce((a, b) => (a.species.tempF[1] <= b.species.tempF[1] ? a : b)).species;
      const warmest = picks.reduce((a, b) => (a.species.tempF[0] >= b.species.tempF[0] ? a : b)).species;
      notes.push({
        level: "problem",
        text: `${cap(coolest.plural)} (up to ${coolest.tempF[1]}°F) and ${warmest.plural} (${warmest.tempF[0]}°F and up) need different temperatures.`,
      });
    }
  }
  const targetTemp = tempRange
    ? Math.round((tempRange[0] + tempRange[1]) / 2)
    : picks.length
    ? Math.round(picks.reduce((n, p) => n + (p.species.tempF[0] + p.species.tempF[1]) / 2, 0) / picks.length)
    : DEFAULT_TEMP;

  // Pairwise compatibility
  const fish = picks.map((p) => p.species);
  const nippers = fish.filter((s) => s.finNipper);
  const longFinned = fish.filter((s) => s.longFins);
  for (const nipper of nippers) {
    const targets = longFinned.filter((s) => s.id !== nipper.id);
    if (targets.length) {
      notes.push({
        level: "caution",
        text: `${cap(nipper.plural)} often nip the long fins of ${targets.map((t) => t.plural).join(" and ")}.`,
      });
    }
  }
  for (const hunter of fish.filter((s) => s.eatsSmallFish)) {
    const prey = fish.filter((s) => s.kind === "fish" && s.id !== hunter.id && s.adultInches <= 1.5);
    if (prey.length) {
      notes.push({
        level: "caution",
        text: `Adult ${hunter.plural} can eat fish as small as ${prey.map((t) => t.plural).join(" and ")}.`,
      });
    }
  }
  const dwarfShrimp = fish.filter((s) => s.kind === "shrimp");
  const shrimpEaters = fish.filter((s) => s.kind === "fish" && !s.shrimpSafe);
  if (dwarfShrimp.length && shrimpEaters.length) {
    notes.push({
      level: "caution",
      text: `${cap(shrimpEaters.map((s) => s.plural).join(" and "))} may eat ${dwarfShrimp.map((s) => s.plural).join(" and ")}. Dense plants give the shrimp cover.`,
    });
  }
  const territorial = fish.filter((s) => s.territorialSurface);
  if (territorial.length > 1) {
    notes.push({
      level: "caution",
      text: `${cap(territorial.map((s) => s.plural).join(" and "))} both claim the surface and often fight.`,
    });
  }
  const loners = fish.filter((s) => s.speciesOnly);
  const others = fish.filter((s) => s.kind === "fish" && !s.speciesOnly);
  if (loners.length && others.length) {
    notes.push({
      level: "caution",
      text: `${cap(loners[0].plural)} are best kept only with their own kind. They outgrow and out-eat most tank mates.`,
    });
  }

  if (percent > 100) {
    notes.push({
      level: "problem",
      text: "This tank is overstocked. Remove some fish or choose a bigger tank.",
    });
  }

  const breeders = picks.filter((p) => p.species.livebearer && p.count >= 2);
  if (breeders.length) {
    notes.push({
      level: "info",
      text: `${cap(breeders.map((p) => p.species.plural).join(" and "))} breed readily. Keep males only if you don't want fry.`,
    });
  }

  const order = { problem: 0, caution: 1, info: 2 };
  notes.sort((a, b) => order[a.level] - order[b.level]);

  return {
    picks,
    totalAnimals,
    loadPoints,
    capacityPoints,
    percent,
    status: statusFor(percent, totalAnimals),
    notes,
    tempRange,
    targetTemp,
    lowFlow: picks.length > 0 && picks.every((p) => p.species.lowFlow),
    prefersSand: picks.some((p) => p.species.prefersSand),
    heavyWaste: picks.some((p) => p.species.load >= 6) || percent > 90,
  };
}

/** True when the stock list has no problems or cautions (info notes are fine). */
export function isCompatible(gallons: number, stock: Stock): boolean {
  return analyze(gallons, stock).notes.every((n) => n.level === "info");
}

/** How many of one species fit in a tank by themselves at a comfortable stocking level. */
export function maxAloneIn(species: Species, gallons: number): number {
  if (gallons < species.minGallons) return 0;
  const byLoad = Math.floor((capacityFor(gallons) * 0.9) / species.load);
  const byGuideline = species.gallonsEach ? Math.floor(gallons / species.gallonsEach) : byLoad;
  const limited = Math.min(byLoad, byGuideline, species.maxPerTank ?? Infinity);
  // Colony animals with almost no load are capped at a sensible starting number
  const capped = species.load < 0.2 ? Math.min(limited, gallons * 4) : limited;
  return capped >= species.minGroup ? capped : 0;
}

/** The single-species limit for a tank, with a one-sentence reason a keeper can check. */
export function explainMaxAlone(species: Species, gallons: number): { max: number; reason: string } {
  const max = maxAloneIn(species, gallons);
  const plural = species.plural.charAt(0).toUpperCase() + species.plural.slice(1);
  if (gallons < species.minGallons) {
    return {
      max: 0,
      reason: `${plural} need a tank of at least ${species.minGallons} gallons${
        species.minGroup > 1 ? `, because they should be kept in a group of ${species.minGroup} or more` : ""
      }.`,
    };
  }
  if (max === 0) {
    return { max: 0, reason: `A healthy group of ${species.minGroup} would overstock a tank this size.` };
  }
  if (species.maxPerTank && max >= species.maxPerTank) {
    return { max, reason: species.maxReason ?? `Keep at most ${species.maxPerTank} per tank.` };
  }
  const byLoad = Math.floor((capacityFor(gallons) * 0.9) / species.load);
  const each = species.gallonsEach;
  const group = species.minGroup > 1 ? ` Keep at least ${species.minGroup} together.` : "";
  if (each && Math.floor(gallons / each) <= byLoad) {
    const rule =
      each < 1 ? "a little more than one per gallon" : each === 1 ? "about one per gallon" : `about one per ${each} gallons`;
    return { max, reason: `These numbers follow the common guideline of ${rule} for ${species.plural}.${group}` };
  }
  return {
    max,
    reason: `These numbers keep the tank at about 90% of its stocking capacity, which leaves a margin for water quality.${group}`,
  };
}

/** Species that can share a tank with the given one without any warnings. */
export function tankMatesFor(species: Species, all: Species[]): Species[] {
  return all.filter((other) => {
    if (other.id === species.id) return false;
    const notes = analyze(75, {
      [species.id]: Math.min(species.minGroup, species.maxPerTank ?? 99),
      [other.id]: Math.min(other.minGroup, other.maxPerTank ?? 99),
    }).notes;
    return notes.every((n) => n.level === "info");
  });
}

/** Encodes a tank for sharing: ?g=10&f=neon-tetra.6,platy.3&r=68 */
export function encodeTank(gallons: number, stock: Stock, roomTemp: number): string {
  const fish = Object.entries(stock)
    .filter(([, n]) => n > 0)
    .map(([id, n]) => `${id}.${n}`)
    .join(",");
  const params = new URLSearchParams({ g: String(gallons) });
  if (fish) params.set("f", fish);
  if (roomTemp !== 68) params.set("r", String(roomTemp));
  return params.toString();
}

export function decodeTank(search: string): { gallons: number; stock: Stock; roomTemp: number } | null {
  const params = new URLSearchParams(search);
  if (!params.has("g")) return null;
  const gallons = Number(params.get("g"));
  if (!Number.isFinite(gallons)) return null;
  const stock: Stock = {};
  for (const chunk of (params.get("f") ?? "").split(",")) {
    const cut = chunk.lastIndexOf(".");
    const id = chunk.slice(0, cut);
    const count = Math.round(Number(chunk.slice(cut + 1)));
    if (SPECIES_BY_ID[id] && count > 0) stock[id] = Math.min(count, 40);
  }
  const roomTemp = Number(params.get("r")) || 68;
  return { gallons, stock, roomTemp: Math.max(55, Math.min(85, roomTemp)) };
}

export function stockFromPairs(pairs: [string, number][]): Stock {
  return Object.fromEntries(pairs);
}
