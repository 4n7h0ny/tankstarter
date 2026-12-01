/**
 * Freshwater species data.
 *
 * Values are the commonly published care ranges (retailer care sheets and hobbyist
 * references such as Aquarium Co-Op, Aqueon and Seriously Fish). Where sources disagree,
 * the more cautious figure is used (bigger tank, bigger group). `load` is our own
 * stocking weight, roughly adult inches adjusted for body mass and waste. See
 * /how-it-works for the method. Nothing here comes from hands-on testing.
 */
export type Diet =
  | "tropical-flakes"
  | "micro-pellets"
  | "betta-pellets"
  | "sinking-wafers"
  | "algae-wafers"
  | "goldfish-food"
  | "cichlid-pellets"
  | "shrimp-food";

export type Category = "centerpiece" | "schooling" | "livebearer" | "bottom" | "invertebrate";

export interface Species {
  id: string;
  slug: string;
  name: string;
  /** Lowercase plural for sentences, e.g. "neon tetras". */
  plural: string;
  scientific: string;
  category: Category;
  kind: "fish" | "shrimp" | "snail";
  adultInches: number;
  minGallons: number;
  tempF: [number, number];
  /** Smallest group it should be kept in. */
  minGroup: number;
  /** Most of this species one tank should hold, when there is a hard limit. */
  maxPerTank?: number;
  maxReason?: string;
  temperament: "peaceful" | "semi-aggressive";
  zone: "top" | "middle" | "bottom" | "all";
  /** Stocking weight per adult. */
  load: number;
  /**
   * Common "one per N gallons" guideline. Caps the single-species "how many per tank"
   * answer, which bioload alone overstates for grazers and small schooling fish.
   */
  gallonsEach?: number;
  diet: Diet;
  /** Long, flowing fins that fin-nippers target. */
  longFins?: boolean;
  finNipper?: boolean;
  /** Big enough to eat fish under about 1.5 inches. */
  eatsSmallFish?: boolean;
  /** Safe to keep with adult dwarf shrimp. */
  shrimpSafe: boolean;
  /** Territorial surface dwellers that clash with each other (bettas, gouramis). */
  territorialSurface?: boolean;
  /** Prefers gentle filter flow. */
  lowFlow?: boolean;
  /** Does best on sand (soft-bellied or burrowing bottom dwellers). */
  prefersSand?: boolean;
  /** Breeds readily in a home tank. */
  livebearer?: boolean;
  /** Best kept only with its own kind. */
  speciesOnly?: boolean;
  popular?: boolean;
  /** Icon colours: [background, body]. */
  colors: [string, string];
  summary: string;
  careNotes: string[];
}

export const SPECIES: Species[] = [
  {
    id: "betta", slug: "betta", name: "Betta", plural: "bettas", scientific: "Betta splendens",
    category: "centerpiece", kind: "fish", adultInches: 2.5, minGallons: 5, tempF: [76, 82],
    minGroup: 1, maxPerTank: 1, maxReason: "Male bettas fight, so keep one per tank.",
    temperament: "semi-aggressive", zone: "top", load: 2.5, diet: "betta-pellets",
    longFins: true, shrimpSafe: false, territorialSurface: true, lowFlow: true, popular: true,
    colors: ["#f8d5cf", "#e8573a"],
    summary: "A colourful, personable fish that does best alone or with calm tank mates in a heated, filtered tank of 5 gallons or more.",
    careNotes: [
      "Needs a heater. Bettas are tropical and become sluggish below about 76°F.",
      "Prefers gentle flow; a sponge filter or a baffled filter works well.",
      "Breathes air at the surface, so leave a gap under the lid.",
    ],
  },
  {
    id: "neon-tetra", slug: "neon-tetra", name: "Neon tetra", plural: "neon tetras", scientific: "Paracheirodon innesi",
    category: "schooling", kind: "fish", adultInches: 1.5, minGallons: 10, tempF: [70, 79],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 0.9, gallonsEach: 1.5, diet: "micro-pellets",
    shrimpSafe: true, popular: true, colors: ["#d3e9fb", "#2b7fd1"],
    summary: "A small, peaceful schooling fish with a bright blue stripe. Keep at least six in a mature tank of 10 gallons or more.",
    careNotes: [
      "Add them to a tank that has finished cycling; neons are sensitive to new-tank water swings.",
      "A bigger school (8 to 10) shows better colour and less hiding.",
    ],
  },
  {
    id: "cardinal-tetra", slug: "cardinal-tetra", name: "Cardinal tetra", plural: "cardinal tetras", scientific: "Paracheirodon axelrodi",
    category: "schooling", kind: "fish", adultInches: 2, minGallons: 20, tempF: [75, 82],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 0.9, gallonsEach: 1.5, diet: "micro-pellets",
    shrimpSafe: true, colors: ["#fbd7d7", "#d63a3a"],
    summary: "Like a neon tetra with a full red stripe, and happier in warmer water. Keep six or more in 20 gallons or larger.",
    careNotes: ["Likes warmer water than neon tetras, which makes it a good match for angelfish and rams."],
  },
  {
    id: "ember-tetra", slug: "ember-tetra", name: "Ember tetra", plural: "ember tetras", scientific: "Hyphessobrycon amandae",
    category: "schooling", kind: "fish", adultInches: 0.8, minGallons: 10, tempF: [73, 82],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 0.4, gallonsEach: 1, diet: "micro-pellets",
    shrimpSafe: true, colors: ["#fde1c9", "#ee7b22"],
    summary: "A tiny orange schooling fish that suits small planted tanks. Keep six or more.",
    careNotes: ["Needs small food: crushed flakes or micro pellets."],
  },
  {
    id: "rummy-nose-tetra", slug: "rummy-nose-tetra", name: "Rummy-nose tetra", plural: "rummy-nose tetras", scientific: "Petitella rhodostoma",
    category: "schooling", kind: "fish", adultInches: 2, minGallons: 20, tempF: [75, 81],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 1.2, gallonsEach: 2, diet: "micro-pellets",
    shrimpSafe: true, colors: ["#fbd9d9", "#c93030"],
    summary: "A tight-schooling tetra with a red nose that fades when water quality drops. Keep six or more in 20 gallons or larger.",
    careNotes: ["Schools more tightly than most tetras, so it looks best in a longer tank."],
  },
  {
    id: "black-skirt-tetra", slug: "black-skirt-tetra", name: "Black skirt tetra", plural: "black skirt tetras", scientific: "Gymnocorymbus ternetzi",
    category: "schooling", kind: "fish", adultInches: 2.5, minGallons: 20, tempF: [70, 79],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 1.8, diet: "tropical-flakes",
    finNipper: true, shrimpSafe: false, colors: ["#e2e2e2", "#3d3d3d"],
    summary: "A hardy, deep-bodied tetra. Peaceful in a group of six or more, but known to nip long fins.",
    careNotes: ["Avoid keeping with bettas, angelfish or fancy guppies, whose fins it may nip."],
  },
  {
    id: "guppy", slug: "guppy", name: "Guppy", plural: "guppies", scientific: "Poecilia reticulata",
    category: "livebearer", kind: "fish", adultInches: 2, minGallons: 10, tempF: [72, 82],
    minGroup: 3, temperament: "peaceful", zone: "top", load: 1.2, gallonsEach: 2, diet: "tropical-flakes",
    longFins: true, shrimpSafe: true, livebearer: true, popular: true, colors: ["#fde9c4", "#e59a12"],
    summary: "A colourful, hardy livebearer that suits beginners. Keep three or more in 10 gallons or larger.",
    careNotes: [
      "Mixed-sex groups breed constantly. For no fry, keep males only.",
      "With females, keep two or three females per male.",
    ],
  },
  {
    id: "endler", slug: "endlers-livebearer", name: "Endler's livebearer", plural: "Endler's livebearers", scientific: "Poecilia wingei",
    category: "livebearer", kind: "fish", adultInches: 1.2, minGallons: 5, tempF: [72, 82],
    minGroup: 3, temperament: "peaceful", zone: "top", load: 0.7, gallonsEach: 1, diet: "micro-pellets",
    shrimpSafe: true, livebearer: true, colors: ["#dff3d0", "#4f9d1e"],
    summary: "A smaller relative of the guppy that works in tanks as small as 5 gallons. Keep three or more.",
    careNotes: ["Breeds as readily as guppies; a males-only group avoids fry."],
  },
  {
    id: "platy", slug: "platy", name: "Platy", plural: "platies", scientific: "Xiphophorus maculatus",
    category: "livebearer", kind: "fish", adultInches: 2.5, minGallons: 10, tempF: [70, 80],
    minGroup: 3, temperament: "peaceful", zone: "middle", load: 1.8, diet: "tropical-flakes",
    shrimpSafe: true, livebearer: true, popular: true, colors: ["#fbdcc8", "#e0672b"],
    summary: "A sturdy, peaceful livebearer in many colours. Keep three or more in 10 gallons or larger.",
    careNotes: ["Will breed in mixed-sex groups, though less explosively than guppies."],
  },
  {
    id: "molly", slug: "molly", name: "Molly", plural: "mollies", scientific: "Poecilia sphenops",
    category: "livebearer", kind: "fish", adultInches: 4, minGallons: 20, tempF: [75, 80],
    minGroup: 3, temperament: "peaceful", zone: "middle", load: 3.5, diet: "tropical-flakes",
    shrimpSafe: false, livebearer: true, colors: ["#e4e4e4", "#2b2b2b"],
    summary: "A larger livebearer that needs more room than guppies or platies. Keep three or more in 20 gallons or larger.",
    careNotes: ["Does best in harder, alkaline water.", "Grazes on algae, so it produces a lot of waste for its size."],
  },
  {
    id: "swordtail", slug: "swordtail", name: "Swordtail", plural: "swordtails", scientific: "Xiphophorus hellerii",
    category: "livebearer", kind: "fish", adultInches: 5, minGallons: 29, tempF: [72, 79],
    minGroup: 3, temperament: "peaceful", zone: "middle", load: 4, diet: "tropical-flakes",
    shrimpSafe: false, livebearer: true, colors: ["#fbd6c4", "#d9481c"],
    summary: "An active livebearer; males carry a long sword on the tail. Needs swimming room, so 29 gallons or larger.",
    careNotes: ["A strong jumper, so use a tight lid.", "Males can bully each other; keep one male or several."],
  },
  {
    id: "zebra-danio", slug: "zebra-danio", name: "Zebra danio", plural: "zebra danios", scientific: "Danio rerio",
    category: "schooling", kind: "fish", adultInches: 2, minGallons: 10, tempF: [64, 77],
    minGroup: 6, temperament: "peaceful", zone: "top", load: 1.2, gallonsEach: 2, diet: "tropical-flakes",
    shrimpSafe: true, popular: true, colors: ["#dfe6f5", "#3a4f96"],
    summary: "A fast, hardy schooling fish that tolerates cooler water. Keep six or more.",
    careNotes: ["Very active; a longer tank suits it better than a tall one.", "Comfortable at room temperature in most homes."],
  },
  {
    id: "white-cloud", slug: "white-cloud-mountain-minnow", name: "White cloud minnow", plural: "white cloud minnows", scientific: "Tanichthys albonubes",
    category: "schooling", kind: "fish", adultInches: 1.5, minGallons: 10, tempF: [60, 72],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 0.8, gallonsEach: 1.5, diet: "micro-pellets",
    shrimpSafe: true, colors: ["#f6e3cf", "#b8642a"],
    summary: "A small coldwater schooling fish that usually needs no heater. Keep six or more.",
    careNotes: ["Prefers cool water, so don't mix it with tropical fish that need 76°F or more."],
  },
  {
    id: "harlequin-rasbora", slug: "harlequin-rasbora", name: "Harlequin rasbora", plural: "harlequin rasboras", scientific: "Trigonostigma heteromorpha",
    category: "schooling", kind: "fish", adultInches: 2, minGallons: 10, tempF: [73, 82],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 1.1, gallonsEach: 1.5, diet: "micro-pellets",
    shrimpSafe: true, colors: ["#f9dcd0", "#c8552d"],
    summary: "A calm, hardy schooling fish with a black triangle patch. Keep six or more.",
    careNotes: ["One of the most reliable schooling fish for a first community tank."],
  },
  {
    id: "chili-rasbora", slug: "chili-rasbora", name: "Chili rasbora", plural: "chili rasboras", scientific: "Boraras brigittae",
    category: "schooling", kind: "fish", adultInches: 0.8, minGallons: 5, tempF: [72, 82],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 0.3, gallonsEach: 0.75, diet: "micro-pellets",
    shrimpSafe: true, lowFlow: true, colors: ["#fbd3d0", "#d02f2f"],
    summary: "A tiny red nano fish for small planted tanks. Keep six or more.",
    careNotes: ["Needs very small food and gentle flow.", "Easily outcompeted, so keep it with other tiny, calm species."],
  },
  {
    id: "cherry-barb", slug: "cherry-barb", name: "Cherry barb", plural: "cherry barbs", scientific: "Puntius titteya",
    category: "schooling", kind: "fish", adultInches: 2, minGallons: 20, tempF: [73, 81],
    minGroup: 6, temperament: "peaceful", zone: "middle", load: 1.3, gallonsEach: 2, diet: "tropical-flakes",
    shrimpSafe: true, colors: ["#fbd4d4", "#c7362f"],
    summary: "The peaceful barb. Males turn deep red. Keep six or more in 20 gallons or larger.",
    careNotes: ["Unlike tiger barbs, cherry barbs rarely nip fins."],
  },
  {
    id: "tiger-barb", slug: "tiger-barb", name: "Tiger barb", plural: "tiger barbs", scientific: "Puntigrus tetrazona",
    category: "schooling", kind: "fish", adultInches: 3, minGallons: 29, tempF: [72, 79],
    minGroup: 6, temperament: "semi-aggressive", zone: "middle", load: 2.4, diet: "tropical-flakes",
    finNipper: true, shrimpSafe: false, colors: ["#fbe7bf", "#c98a0f"],
    summary: "A bold, striped schooling fish and a well-known fin nipper. Keep six or more in 29 gallons or larger.",
    careNotes: ["A bigger group (8 or more) keeps the nipping within the school.", "Don't keep with long-finned or slow fish."],
  },
  {
    id: "bronze-cory", slug: "corydoras", name: "Corydoras catfish", plural: "corydoras", scientific: "Corydoras aeneus and similar",
    category: "bottom", kind: "fish", adultInches: 2.5, minGallons: 20, tempF: [72, 79],
    minGroup: 6, temperament: "peaceful", zone: "bottom", load: 1.3, gallonsEach: 2.5, diet: "sinking-wafers",
    shrimpSafe: true, prefersSand: true, popular: true, colors: ["#e3ddd3", "#7b6a55"],
    summary: "A peaceful bottom-dwelling catfish for community tanks. Keep six or more of the same species in 20 gallons or larger.",
    careNotes: [
      "Sand or smooth gravel protects the barbels it uses to find food.",
      "Needs its own sinking food; it can't live on leftovers.",
    ],
  },
  {
    id: "pygmy-cory", slug: "pygmy-corydoras", name: "Pygmy corydoras", plural: "pygmy corydoras", scientific: "Corydoras pygmaeus",
    category: "bottom", kind: "fish", adultInches: 1, minGallons: 10, tempF: [72, 79],
    minGroup: 6, temperament: "peaceful", zone: "bottom", load: 0.5, gallonsEach: 1.5, diet: "sinking-wafers",
    shrimpSafe: true, prefersSand: true, colors: ["#e6e1d8", "#8d7d68"],
    summary: "A one-inch corydoras that fits a 10-gallon tank. Keep six or more.",
    careNotes: ["Often swims in midwater with small tetras and rasboras."],
  },
  {
    id: "bristlenose-pleco", slug: "bristlenose-pleco", name: "Bristlenose pleco", plural: "bristlenose plecos", scientific: "Ancistrus sp.",
    category: "bottom", kind: "fish", adultInches: 5, minGallons: 29, tempF: [73, 81],
    minGroup: 1, temperament: "peaceful", zone: "bottom", load: 6, diet: "algae-wafers",
    shrimpSafe: true, colors: ["#e0d8cc", "#5e4a33"],
    summary: "An algae-eating catfish that stays around 5 inches, unlike the common pleco. One fits a tank of 29 gallons or larger.",
    careNotes: [
      "Produces a lot of waste, so it counts heavily toward stocking.",
      "Needs driftwood to rasp on, plus algae wafers and vegetables.",
    ],
  },
  {
    id: "otocinclus", slug: "otocinclus", name: "Otocinclus", plural: "otocinclus", scientific: "Otocinclus sp.",
    category: "bottom", kind: "fish", adultInches: 2, minGallons: 20, tempF: [72, 79],
    minGroup: 6, temperament: "peaceful", zone: "all", load: 0.9, gallonsEach: 2.5, diet: "algae-wafers",
    shrimpSafe: true, colors: ["#e8e3d6", "#6f6a4c"],
    summary: "A small algae grazer for planted tanks. Keep a group in a mature tank of 20 gallons or larger.",
    careNotes: ["Add only to an established tank with algae to graze; it often starves in new tanks."],
  },
  {
    id: "kuhli-loach", slug: "kuhli-loach", name: "Kuhli loach", plural: "kuhli loaches", scientific: "Pangio kuhlii",
    category: "bottom", kind: "fish", adultInches: 4, minGallons: 20, tempF: [75, 82],
    minGroup: 5, temperament: "peaceful", zone: "bottom", load: 1.2, gallonsEach: 2.5, diet: "sinking-wafers",
    shrimpSafe: true, prefersSand: true, colors: ["#f6e0c6", "#a45a1d"],
    summary: "An eel-shaped, shy bottom dweller that is most active at night. Keep five or more in 20 gallons or larger.",
    careNotes: ["Burrows, so use sand.", "Can squeeze through small gaps; cover filter intakes and use a tight lid."],
  },
  {
    id: "dwarf-gourami", slug: "dwarf-gourami", name: "Dwarf gourami", plural: "dwarf gouramis", scientific: "Trichogaster lalius",
    category: "centerpiece", kind: "fish", adultInches: 3, minGallons: 10, tempF: [72, 82],
    minGroup: 1, maxPerTank: 1, maxReason: "Male dwarf gouramis are territorial, so keep one per tank.",
    temperament: "peaceful", zone: "top", load: 3, diet: "tropical-flakes",
    shrimpSafe: false, territorialSurface: true, lowFlow: true, colors: ["#d4e6fb", "#2f6fc7"],
    summary: "A colourful centerpiece fish for 10 gallons or larger. Keep one male per tank.",
    careNotes: ["Breathes air at the surface, like a betta.", "Prefers calm water with floating plants."],
  },
  {
    id: "honey-gourami", slug: "honey-gourami", name: "Honey gourami", plural: "honey gouramis", scientific: "Trichogaster chuna",
    category: "centerpiece", kind: "fish", adultInches: 2, minGallons: 10, tempF: [72, 82],
    minGroup: 1, temperament: "peaceful", zone: "top", load: 1.8, diet: "tropical-flakes",
    shrimpSafe: true, lowFlow: true, colors: ["#fdecc4", "#e2a411"],
    summary: "A small, gentle gourami and one of the easiest centerpiece fish for a community tank.",
    careNotes: ["Milder than the dwarf gourami, and can be kept singly or in a small group."],
  },
  {
    id: "pearl-gourami", slug: "pearl-gourami", name: "Pearl gourami", plural: "pearl gouramis", scientific: "Trichopodus leerii",
    category: "centerpiece", kind: "fish", adultInches: 4.5, minGallons: 29, tempF: [75, 82],
    minGroup: 1, temperament: "peaceful", zone: "top", load: 4.5, diet: "tropical-flakes",
    longFins: true, shrimpSafe: false, lowFlow: true, colors: ["#ece6dc", "#8c7450"],
    summary: "A large, graceful gourami with a pearl-spotted body. Needs 29 gallons or larger.",
    careNotes: ["Peaceful for its size, but its long feeler fins are a target for fin nippers."],
  },
  {
    id: "angelfish", slug: "angelfish", name: "Angelfish", plural: "angelfish", scientific: "Pterophyllum scalare",
    category: "centerpiece", kind: "fish", adultInches: 6, minGallons: 29, tempF: [76, 82],
    minGroup: 1, temperament: "semi-aggressive", zone: "middle", load: 9, diet: "cichlid-pellets",
    longFins: true, eatsSmallFish: true, shrimpSafe: false, colors: ["#e9e9e9", "#555555"],
    summary: "A tall, striking cichlid that needs a tank of 29 gallons or larger, and taller is better.",
    careNotes: [
      "Adults eat fish small enough to fit in their mouths, including neon tetras.",
      "Its body is taller than it is long, so tank height matters as much as volume.",
    ],
  },
  {
    id: "german-blue-ram", slug: "german-blue-ram", name: "German blue ram", plural: "German blue rams", scientific: "Mikrogeophagus ramirezi",
    category: "centerpiece", kind: "fish", adultInches: 2.5, minGallons: 20, tempF: [78, 85],
    minGroup: 1, temperament: "peaceful", zone: "bottom", load: 2.5, diet: "cichlid-pellets",
    shrimpSafe: false, colors: ["#d6ecf7", "#2a87b8"],
    summary: "A small, colourful cichlid that needs warm, clean water. Best in a mature tank of 20 gallons or larger.",
    careNotes: ["Needs warmer water than most community fish, so choose tank mates that also like 80°F.", "Sensitive to poor water quality; not a first fish."],
  },
  {
    id: "fancy-goldfish", slug: "fancy-goldfish", name: "Fancy goldfish", plural: "fancy goldfish", scientific: "Carassius auratus",
    category: "centerpiece", kind: "fish", adultInches: 6, minGallons: 20, tempF: [60, 74],
    minGroup: 1, temperament: "peaceful", zone: "all", load: 13, diet: "goldfish-food",
    longFins: true, eatsSmallFish: true, shrimpSafe: false, speciesOnly: true, popular: true,
    colors: ["#fde2c2", "#ef7d1a"],
    summary: "A round-bodied coldwater fish that grows large and produces a lot of waste. Plan on 20 gallons for the first and about 10 more for each extra fish.",
    careNotes: [
      "Usually needs no heater at normal room temperature.",
      "Needs strong filtration and large weekly water changes.",
      "Not a bowl fish, and not a good match for tropical community fish.",
    ],
  },
  {
    id: "cherry-shrimp", slug: "cherry-shrimp", name: "Cherry shrimp", plural: "cherry shrimp", scientific: "Neocaridina davidi",
    category: "invertebrate", kind: "shrimp", adultInches: 1.2, minGallons: 5, tempF: [65, 80],
    minGroup: 5, temperament: "peaceful", zone: "bottom", load: 0.1, diet: "shrimp-food",
    shrimpSafe: true, lowFlow: true, popular: true, colors: ["#f9d3d6", "#cf2f45"],
    summary: "A small red shrimp that grazes on algae and biofilm. Start a colony of five or more in 5 gallons or larger.",
    careNotes: [
      "Adds almost nothing to stocking, and breeds readily in a healthy tank.",
      "Use a sponge filter or cover the intake so shrimplets aren't pulled in.",
      "Sensitive to copper, which is in some fish medications.",
    ],
  },
  {
    id: "amano-shrimp", slug: "amano-shrimp", name: "Amano shrimp", plural: "Amano shrimp", scientific: "Caridina multidentata",
    category: "invertebrate", kind: "shrimp", adultInches: 2, minGallons: 10, tempF: [68, 80],
    minGroup: 3, temperament: "peaceful", zone: "bottom", load: 0.3, gallonsEach: 2, diet: "shrimp-food",
    shrimpSafe: true, colors: ["#e4ecdf", "#6f8a5c"],
    summary: "A larger, clear shrimp known as one of the best algae eaters. Keep three or more.",
    careNotes: ["Bigger than cherry shrimp, so it is safer with small community fish.", "Will not breed in fresh water."],
  },
  {
    id: "nerite-snail", slug: "nerite-snail", name: "Nerite snail", plural: "nerite snails", scientific: "Neritina sp.",
    category: "invertebrate", kind: "snail", adultInches: 1, minGallons: 5, tempF: [72, 80],
    minGroup: 1, temperament: "peaceful", zone: "all", load: 0.4, gallonsEach: 5, diet: "algae-wafers",
    shrimpSafe: true, colors: ["#efe6cf", "#8a6b1f"],
    summary: "An algae-eating snail that can't reproduce in fresh water, so it won't overrun the tank.",
    careNotes: ["Climbs out of open tanks, so use a lid.", "Lays small white eggs on hard surfaces that never hatch in fresh water."],
  },
  {
    id: "mystery-snail", slug: "mystery-snail", name: "Mystery snail", plural: "mystery snails", scientific: "Pomacea bridgesii",
    category: "invertebrate", kind: "snail", adultInches: 2, minGallons: 5, tempF: [68, 82],
    minGroup: 1, temperament: "peaceful", zone: "all", load: 1.5, gallonsEach: 5, diet: "algae-wafers",
    shrimpSafe: true, colors: ["#fbe9b8", "#d6a40f"],
    summary: "A large, active snail in gold, blue and purple. One fits a tank of 5 gallons or larger.",
    careNotes: ["Produces more waste than its size suggests.", "Needs calcium in the water or diet to keep its shell healthy."],
  },
];

export const SPECIES_BY_ID: Record<string, Species> = Object.fromEntries(
  SPECIES.map((s) => [s.id, s])
);

export const CATEGORY_LABELS: Record<Category, string> = {
  centerpiece: "Centerpiece fish",
  schooling: "Schooling fish",
  livebearer: "Livebearers",
  bottom: "Bottom dwellers",
  invertebrate: "Shrimp & snails",
};
