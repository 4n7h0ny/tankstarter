/** Standard US glass tank sizes. Dimensions and filled weights are the usual published chart values. */
export interface TankSize {
  gallons: number;
  slug: string;
  label: string;
  /** Length × width × height in inches. */
  dims: [number, number, number];
  /** Approximate weight when full of water, gravel and equipment, in lbs. */
  filledLbs: number;
  /** Approximate weight of the empty glass tank, in lbs. */
  emptyLbs: number;
  /** Other common sizes people mean by this gallon figure. */
  variantNote?: string;
  tagline: string;
  intro: string;
  /** Ready-made stocking ideas: [speciesId, count][]. */
  ideas: { name: string; note: string; stock: [string, number][] }[];
}

export const TANKS: TankSize[] = [
  {
    gallons: 5, slug: "5-gallon", label: "5 gallon", dims: [16, 8, 10], filledLbs: 62, emptyLbs: 7,
    tagline: "Betta and shrimp tanks",
    intro: "A 5-gallon tank is the smallest size worth setting up. It suits one betta, a shrimp colony or a group of the very smallest fish. Small tanks swing in temperature and water quality quickly, so a heater and a filter matter even more here.",
    ideas: [
      { name: "Betta and a snail", note: "The classic 5-gallon tank. The snail cleans up algae.", stock: [["betta", 1], ["nerite-snail", 1]] },
      { name: "Shrimp colony", note: "A colony that grows by itself and needs very little.", stock: [["cherry-shrimp", 8], ["nerite-snail", 1]] },
      { name: "Nano school", note: "Tiny red fish over a planted background.", stock: [["chili-rasbora", 6], ["cherry-shrimp", 5]] },
    ],
  },
  {
    gallons: 10, slug: "10-gallon", label: "10 gallon", dims: [20, 10, 12], filledLbs: 111, emptyLbs: 11,
    tagline: "The classic first tank",
    intro: "The 10-gallon is the most common starter tank. It holds one small school of fish or a centerpiece fish with a few companions. It is too small for most bottom-dwelling catfish and for any fish that grows past about 3 inches.",
    ideas: [
      { name: "Neon school with shrimp", note: "One bright school and a clean-up crew.", stock: [["neon-tetra", 6], ["cherry-shrimp", 5], ["nerite-snail", 1]] },
      { name: "Betta community", note: "A betta with a calm group on the bottom.", stock: [["betta", 1], ["pygmy-cory", 6]] },
      { name: "Colour mix", note: "Guppies up top, embers in the middle.", stock: [["guppy", 3], ["ember-tetra", 6]] },
    ],
  },
  {
    gallons: 20, slug: "20-gallon", label: "20 gallon", dims: [24, 12, 16], filledLbs: 225, emptyLbs: 25,
    variantNote: "This is the 20-gallon high. A 20-gallon long is 30 × 12 × 12 inches.",
    tagline: "Room for a real community",
    intro: "A 20-gallon tank is where a true community becomes possible: a school in the middle, a group of corydoras on the bottom and a centerpiece fish. It is also far more forgiving than a 10-gallon, because the larger water volume changes more slowly.",
    ideas: [
      { name: "Classic community", note: "A school above and catfish below.", stock: [["neon-tetra", 8], ["bronze-cory", 6]] },
      { name: "Hardy starter mix", note: "Tough, active fish that forgive beginner mistakes.", stock: [["platy", 3], ["zebra-danio", 6]] },
      { name: "Gourami centerpiece", note: "One showpiece fish with a red school.", stock: [["honey-gourami", 1], ["cherry-barb", 6], ["amano-shrimp", 3]] },
    ],
  },
  {
    gallons: 29, slug: "29-gallon", label: "29 gallon", dims: [30, 12, 18], filledLbs: 330, emptyLbs: 40,
    variantNote: "A 30-gallon tank is usually 36 × 13 × 16 inches and stocks the same as a 29.",
    tagline: "Schools and centerpiece fish",
    intro: "The 29-gallon has the footprint of a 20-gallon long with extra height. That height suits angelfish, and the volume allows a bristlenose pleco, a large school, or a pair of fancy goldfish.",
    ideas: [
      { name: "Big school community", note: "A tight school, catfish and an algae eater.", stock: [["rummy-nose-tetra", 10], ["bronze-cory", 6], ["bristlenose-pleco", 1]] },
      { name: "Angelfish tank", note: "One angelfish with tank mates too big to eat.", stock: [["angelfish", 1], ["cherry-barb", 6], ["bronze-cory", 6]] },
      { name: "Fancy goldfish pair", note: "Two goldfish, no heater, strong filter.", stock: [["fancy-goldfish", 2]] },
    ],
  },
  {
    gallons: 40, slug: "40-gallon", label: "40 gallon", dims: [36, 18, 16], filledLbs: 458, emptyLbs: 58,
    variantNote: "This is the 40-gallon breeder. A 40-gallon long is 48 × 12 × 16 inches.",
    tagline: "The roomy all-rounder",
    intro: "A 40-gallon breeder is wide and shallow, which gives fish more floor and swimming space than its volume suggests. It handles big schools, active barbs and several centerpiece fish.",
    ideas: [
      { name: "Warm-water community", note: "Cardinals, corydoras and a pearl gourami.", stock: [["cardinal-tetra", 12], ["bronze-cory", 8], ["pearl-gourami", 1], ["bristlenose-pleco", 1]] },
      { name: "Active barb tank", note: "Fast, bold fish that keep to themselves.", stock: [["tiger-barb", 6], ["zebra-danio", 6], ["bristlenose-pleco", 1]] },
      { name: "Fancy goldfish trio", note: "Three goldfish with room to grow.", stock: [["fancy-goldfish", 3]] },
    ],
  },
  {
    gallons: 55, slug: "55-gallon", label: "55 gallon", dims: [48, 13, 21], filledLbs: 625, emptyLbs: 78,
    tagline: "A four-foot showpiece",
    intro: "At four feet long, a 55-gallon gives schooling fish a real run and angelfish enough height. It weighs more than 600 pounds filled, so it needs a proper aquarium stand.",
    ideas: [
      { name: "Angelfish community", note: "A pair of angelfish over a large school.", stock: [["angelfish", 2], ["rummy-nose-tetra", 12], ["bronze-cory", 8], ["bristlenose-pleco", 1]] },
      { name: "Livebearer tank", note: "Colourful, hardy, and always something happening.", stock: [["molly", 6], ["platy", 6], ["swordtail", 4]] },
      { name: "Goldfish group", note: "Four fancy goldfish.", stock: [["fancy-goldfish", 4]] },
    ],
  },
  {
    gallons: 75, slug: "75-gallon", label: "75 gallon", dims: [48, 18, 21], filledLbs: 850, emptyLbs: 140,
    tagline: "Space for big groups",
    intro: "A 75-gallon has the same length as a 55 but is much deeper front to back, which makes it easier to aquascape and more stable. It holds a group of angelfish or very large schools.",
    ideas: [
      { name: "Angelfish group", note: "Four angelfish with a big school below.", stock: [["angelfish", 4], ["cardinal-tetra", 12], ["bronze-cory", 10], ["bristlenose-pleco", 1]] },
      { name: "Barb and loach tank", note: "A dozen tiger barbs with loaches on the sand.", stock: [["tiger-barb", 12], ["kuhli-loach", 8], ["bristlenose-pleco", 2]] },
      { name: "Goldfish group", note: "Five fancy goldfish.", stock: [["fancy-goldfish", 5]] },
    ],
  },
];

export const TANK_BY_GALLONS: Record<number, TankSize> = Object.fromEntries(
  TANKS.map((t) => [t.gallons, t])
);
export const TANK_GALLONS = TANKS.map((t) => t.gallons);
