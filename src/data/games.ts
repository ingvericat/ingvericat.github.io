export interface Game {
  slug: string;
  title: string;
  genre: string;
  description: string;
  /** Bullet points for the game page. */
  features: string[];
  platforms: string[];
  /** Store pages and the browser version; add a link only once the page is live. */
  googlePlayUrl?: string;
  appStoreUrl?: string;
  webUrl?: string;
  /** Pixel size of each file in public/portfolio/<slug>/, in display order (1.webp, 2.webp, ...). */
  shots: [width: number, height: number][];
}

export const games: Game[] = [
  {
    slug: "critterix",
    title: "Critterix: Monster Survival",
    genre: "Action roguelite",
    description:
      "Survive endless monster hordes in a 3D arena: pick a hero, level up, combine upgrades, unleash epic ultimates and bring down giant bosses.",
    features: [
      "Auto-attacking heroes in a real 3D arena: run, jump, dodge and time your ultimate",
      "6 heroes, each with its own attack style, ultimate and passive traits",
      "Level-up cards with stats, new skills and powerful fusions",
      "5 locations and a giant boss at the end of every run",
      "Permanent upgrades, short runs and offline play",
    ],
    platforms: ["Android", "Web"],
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.ingvericat.critterix",
    webUrl: "https://playgama.ai/play/minssonu2nqduo",
    shots: [[1280, 720], [1280, 720], [1280, 720], [1280, 720], [1280, 720]],
  },
  {
    slug: "grand-taxi-adventure",
    title: "Grand Taxi Adventure",
    genre: "Arcade driving",
    description:
      "Drive a yellow cab through a neon-dusk city: pick up passengers, beat the clock, earn tips for clean rides and outrun the police.",
    features: [
      "A retro-synthwave city of three islands linked by bridges",
      "Pick up passengers and deliver them before time runs out",
      "Time bonuses and tips for fast, clean rides",
      "Crash into cars or people and the police come after you",
      "Cruise the coast and drive right onto the beach",
    ],
    platforms: ["iOS", "Android"],
    shots: [[1280, 720], [1280, 720], [1280, 720], [1280, 720], [1280, 720]],
  },
  {
    slug: "cat-farm",
    title: "Cat Farm",
    genre: "Casual farming",
    description:
      "A cozy one-finger farm run by a hard-working cat: grow vegetables, repair the mower, process the harvest in workshops and ship orders to the city.",
    features: [
      "One-finger controls in a cozy portrait farm",
      "Four connected areas to unlock, from the home garden to the river fields",
      "Three workshops: cannery, kitchen and mill",
      "Pack city orders into crates and load the truck",
      "Repair the mower and take it for a drive",
    ],
    platforms: ["iOS", "Android"],
    shots: [[653, 1280], [450, 882], [653, 1280], [653, 1280], [450, 760]],
  },
  {
    slug: "wild-dead-shot",
    title: "Wild Dead Shot",
    genre: "Top-down shooter",
    description:
      "A Wild West action shooter: clear rooms full of bandits, collect coins and upgrade your arsenal on the way to the boss.",
    features: [
      "Move to dodge, stop to shoot",
      "20 levels with rooms full of bandits and boss fights",
      "Upgrade weapons and unlock new heroes",
      "Chests, coins and experience to collect",
    ],
    platforms: ["iOS", "Android"],
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.mzukku.wilddeadshot",
    appStoreUrl: "https://apps.apple.com/app/id6761997848",
    shots: [[540, 850], [540, 850], [540, 850], [540, 850], [540, 850]],
  },
  {
    slug: "bus-simulator",
    title: "Bus Simulator",
    genre: "Driving simulator",
    description:
      "Take the wheel of a coach bus: pick up passengers on city tours, handle winding off-road routes and tight parking challenges, then customise your ride.",
    features: [
      "City tours with passengers to pick up",
      "Off-road routes over hills and bridges",
      "Parking challenges between cones and barriers",
      "Free driving in an open world",
      "Customise your bus with paint, stickers and flags",
    ],
    platforms: ["iOS", "Android"],
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.jb.bus.simulator.game",
    appStoreUrl: "https://apps.apple.com/app/id1606493379",
    shots: [[1280, 720], [1280, 720], [1280, 720], [1280, 720], [1280, 720]],
  },
  {
    slug: "pocket-anglers",
    title: "Pocket Anglers",
    genre: "Fishing simulator",
    description:
      "A casual 3D fishing trip across an open world with four lakes, a day and night cycle, 35 fish species and gear to upgrade.",
    features: [
      "An open 3D world with four lakes",
      "35 fish species, some active only by day or by night",
      "Cast, strike on the bite and reel in with one finger",
      "Sell your catch and upgrade rod, reel, line and bucket",
      "A fish log that keeps your records",
    ],
    platforms: ["Android"],
    shots: [[450, 800], [450, 800], [450, 800], [450, 800], [450, 800]],
  },
];

export const shotSrc = (slug: string, index: number) => `/portfolio/${slug}/${index + 1}.webp`;

export const isLandscape = (game: Game, index = 0) => game.shots[index][0] > game.shots[index][1];
