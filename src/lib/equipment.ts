import { Diet, Species } from "@/data/species";
import { TANK_BY_GALLONS } from "@/data/tanks";
import { Analysis } from "@/lib/stocking";

export interface ShoppingItem {
  id: string;
  /** Plain label, e.g. "Heater". */
  label: string;
  /** The sized part, shown highlighted, e.g. "50 watts". Empty when nothing is sized. */
  spec: string;
  why: string;
  amazonQuery: string;
  linkLabel: string;
}

export interface ShoppingList {
  equipment: ShoppingItem[];
  supplies: ShoppingItem[];
  heaterWatts: number | null;
  filterGph: number;
}

const HEATER_SIZES = [25, 50, 75, 100, 150, 200, 250, 300];
/** Cubic inches of gravel or sand per pound (about 100 lb per cubic foot). */
const CUBIC_INCHES_PER_LB = 17.3;
const SUBSTRATE_DEPTH_IN = 1.5;

/**
 * Heater wattage from tank size and how far the water must be held above room temperature.
 * Based on the common 3-5 watts per gallon guideline for a 10°F rise; smaller tanks lose
 * heat faster per gallon, so they get the higher figure.
 */
export function heaterWattsFor(gallons: number, targetTemp: number, roomTemp: number): number | null {
  const rise = targetTemp - roomTemp;
  if (rise <= 2) return null;
  const wattsPerGallon = gallons <= 10 ? 5 : gallons <= 29 ? 4 : gallons <= 55 ? 3.5 : 3;
  const needed = gallons * wattsPerGallon * (rise / 10);
  return HEATER_SIZES.find((size) => size >= needed) ?? Math.ceil(needed / 100) * 100;
}

export function substrateLbsFor(gallons: number): number {
  const tank = TANK_BY_GALLONS[gallons];
  const [length, width] = tank ? tank.dims : [Math.sqrt(gallons * 20), Math.sqrt(gallons * 5)];
  const lbs = (length * width * SUBSTRATE_DEPTH_IN) / CUBIC_INCHES_PER_LB;
  return lbs < 20 ? Math.ceil(lbs) : Math.ceil(lbs / 5) * 5;
}

/** Conditioner dose at the common "1 mL per 10 gallons" strength. Always defer to the label. */
export function conditionerMl(gallons: number): number {
  return Math.round((gallons / 10) * 10) / 10;
}

const FOOD: Record<Diet, { name: string; query: string }> = {
  "tropical-flakes": { name: "Tropical flake food", query: "tropical fish flake food" },
  "micro-pellets": { name: "Micro pellets for small fish", query: "micro pellets small tropical fish food" },
  "betta-pellets": { name: "Betta pellets", query: "betta fish food pellets" },
  "sinking-wafers": { name: "Sinking wafers for bottom feeders", query: "sinking wafers bottom feeder fish food" },
  "algae-wafers": { name: "Algae wafers", query: "algae wafers aquarium fish food" },
  "goldfish-food": { name: "Sinking goldfish pellets", query: "sinking goldfish pellets food" },
  "cichlid-pellets": { name: "Small cichlid pellets", query: "small cichlid pellets fish food" },
  "shrimp-food": { name: "Shrimp food", query: "aquarium shrimp food pellets" },
};

export function buildShoppingList(gallons: number, analysis: Analysis, roomTemp: number): ShoppingList {
  const tank = TANK_BY_GALLONS[gallons];
  const length = tank ? tank.dims[0] : 24;
  const hasFish = analysis.picks.length > 0;

  // Heater
  const watts = heaterWattsFor(gallons, analysis.targetTemp, roomTemp);
  const twoHeaters = watts !== null && watts > 300;
  const heater: ShoppingItem | null =
    watts === null
      ? null
      : {
          id: "heater",
          label: "Heater",
          spec: twoHeaters ? `two ${Math.ceil(watts / 200) * 100}-watt heaters` : `${watts} watts`,
          why: `Holds ${gallons} gallons at ${analysis.targetTemp}°F in a ${roomTemp}°F room.`,
          amazonQuery: `${twoHeaters ? Math.ceil(watts / 200) * 100 : watts}W adjustable aquarium heater`,
          linkLabel: "See heaters on Amazon",
        };

  // Filter
  const turnover = analysis.lowFlow ? 4 : analysis.heavyWaste ? 6 : 5;
  const filterGph = Math.ceil((gallons * turnover) / 10) * 10;
  const filterType =
    analysis.lowFlow && gallons <= 10
      ? { name: "Sponge filter with air pump", query: `aquarium sponge filter air pump ${gallons} gallon`, link: "See sponge filters on Amazon" }
      : gallons <= 40
      ? { name: "Hang-on-back filter", query: `hang on back aquarium filter ${gallons} gallon`, link: "See filters on Amazon" }
      : { name: "Canister filter", query: `canister filter ${gallons} gallon aquarium`, link: "See canister filters on Amazon" };
  const filterWhy = analysis.lowFlow
    ? "Gentle flow for fish and shrimp that dislike strong current."
    : analysis.heavyWaste
    ? `Turns the tank over about ${turnover} times an hour, for a heavy waste load.`
    : `Turns the tank over about ${turnover} times an hour.`;

  const substrateLbs = substrateLbsFor(gallons);

  const equipment: ShoppingItem[] = [
    {
      id: "tank",
      label: "Tank",
      spec: `${gallons} gallons`,
      why: tank
        ? `Standard size: ${tank.dims[0]} × ${tank.dims[1]} × ${tank.dims[2]} inches, about ${tank.filledLbs} lbs when full.`
        : "Check that your stand is rated for the filled weight.",
      amazonQuery: `${gallons} gallon glass aquarium tank`,
      linkLabel: "See tanks on Amazon",
    },
    ...(heater ? [heater] : []),
    {
      id: "filter",
      label: filterType.name,
      spec: `${filterGph}+ gallons per hour`,
      why: filterWhy,
      amazonQuery: filterType.query,
      linkLabel: filterType.link,
    },
    {
      id: "substrate",
      label: analysis.prefersSand ? "Aquarium sand" : "Gravel or sand",
      spec: `${substrateLbs} lbs`,
      why: analysis.prefersSand
        ? `A ${SUBSTRATE_DEPTH_IN}-inch layer. Sand protects bottom dwellers that dig and sift.`
        : `Enough for a ${SUBSTRATE_DEPTH_IN}-inch layer in this tank.`,
      amazonQuery: analysis.prefersSand ? "aquarium sand substrate" : "aquarium gravel substrate",
      linkLabel: "See substrate on Amazon",
    },
    {
      id: "light",
      label: "LED light and lid",
      spec: `${length} inches long`,
      why: "A lid cuts evaporation and stops fish and snails getting out.",
      amazonQuery: `${length} inch aquarium LED light`,
      linkLabel: "See lights on Amazon",
    },
  ];

  const diets = [...new Set(analysis.picks.map((p) => p.species.diet))];
  const foods: ShoppingItem[] = (hasFish ? diets : (["tropical-flakes"] as Diet[])).map((diet) => ({
    id: `food-${diet}`,
    label: FOOD[diet].name,
    spec: "",
    why: hasFish
      ? `For your ${analysis.picks.filter((p) => p.species.diet === diet).map((p) => p.species.plural).join(" and ")}.`
      : "Feed small portions once or twice a day.",
    amazonQuery: FOOD[diet].query,
    linkLabel: "See on Amazon",
  }));

  const supplies: ShoppingItem[] = [
    {
      id: "conditioner",
      label: "Water conditioner",
      spec: "",
      why: `Removes chlorine from tap water. Roughly ${conditionerMl(gallons)} mL per full fill; follow your bottle's label.`,
      amazonQuery: "aquarium water conditioner dechlorinator",
      linkLabel: "See on Amazon",
    },
    {
      id: "test-kit",
      label: "Liquid water test kit",
      spec: "",
      why: "For cycling the tank before fish go in, and for checking water after.",
      amazonQuery: "freshwater aquarium master test kit liquid",
      linkLabel: "See on Amazon",
    },
    {
      id: "thermometer",
      label: "Thermometer",
      spec: "",
      why: heater ? "A heater's dial is only a rough guide." : "To confirm the water stays in a safe range.",
      amazonQuery: "digital aquarium thermometer",
      linkLabel: "See on Amazon",
    },
    {
      id: "siphon",
      label: "Gravel vacuum",
      spec: "",
      why: `For weekly water changes of about ${Math.round(gallons * 0.25)} gallons (25%).`,
      amazonQuery: gallons <= 10 ? "small aquarium gravel vacuum siphon" : "aquarium gravel vacuum siphon",
      linkLabel: "See on Amazon",
    },
    ...foods,
  ];

  return { equipment, supplies, heaterWatts: watts, filterGph };
}

export interface QuickPick {
  label: string;
  why: string;
  amazonQuery: string;
}

/**
 * The few things a visitor researching one species most likely needs to buy, shown
 * near the top of its page. Ordered by relevance; callers take the first three.
 */
export function quickPicksFor(s: Species): QuickPick[] {
  const picks: QuickPick[] = [
    { label: FOOD[s.diet].name, why: `What ${s.plural} eat day to day.`, amazonQuery: FOOD[s.diet].query },
  ];
  if (s.kind === "snail") {
    picks.push(
      { label: "Calcium for snail shells", why: "Cuttlebone or a calcium supplement keeps shells from thinning and cracking.", amazonQuery: "cuttlebone aquarium snail calcium supplement" },
      { label: "Tight-fitting aquarium lid", why: "Snails climb out of open tanks, especially at night.", amazonQuery: "aquarium glass lid" }
    );
  }
  if (s.kind === "shrimp") {
    picks.push(
      { label: "Shrimp-safe sponge filter", why: "Won't pull in baby shrimp the way a normal filter intake can.", amazonQuery: "aquarium sponge filter shrimp safe" },
      { label: "Shrimp mineral supplement", why: "Helps shrimp molt cleanly in soft tap water.", amazonQuery: "shrimp mineral supplement aquarium" }
    );
  }
  if (s.prefersSand) {
    picks.push({ label: "Aquarium sand", why: `Soft sand protects ${s.plural} as they dig and sift.`, amazonQuery: "aquarium sand substrate" });
  }
  if (s.kind === "fish" && s.lowFlow) {
    picks.push({ label: "Gentle sponge filter", why: `${s.name} prefers calm water over strong filter current.`, amazonQuery: "aquarium sponge filter air pump" });
  }
  if (s.tempF[0] >= 74) {
    picks.push({ label: "Adjustable aquarium heater", why: `${s.name} needs ${s.tempF[0]}–${s.tempF[1]}°F, warmer than most rooms.`, amazonQuery: "adjustable aquarium heater" });
  }
  if (s.speciesOnly) {
    picks.push({ label: "Oversized filter", why: `${s.name} produces heavy waste, so filter for a bigger tank than you have.`, amazonQuery: "hang on back aquarium filter large" });
  }
  picks.push(
    { label: "Water conditioner", why: "Makes tap water safe before it goes in the tank.", amazonQuery: "aquarium water conditioner dechlorinator" },
    { label: "Liquid water test kit", why: "The only way to know the tank is safe for new fish.", amazonQuery: "freshwater aquarium master test kit liquid" }
  );
  return picks.slice(0, 3);
}

/** Tank, kit and stand searches for one tank size, shown near the top of its page. */
export function tankPicksFor(gallons: number): QuickPick[] {
  return [
    { label: `${gallons}-gallon starter kit`, why: "Tank, filter and light in one box; often the cheapest way to start.", amazonQuery: `${gallons} gallon aquarium kit with filter and light` },
    { label: `${gallons}-gallon glass tank only`, why: "If you already have equipment or want to choose your own.", amazonQuery: `${gallons} gallon glass aquarium tank` },
    { label: `Stand for a ${gallons}-gallon tank`, why: "Rated for the full weight, which most furniture isn't.", amazonQuery: `${gallons} gallon aquarium stand` },
  ];
}
