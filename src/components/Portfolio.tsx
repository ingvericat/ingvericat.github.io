"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Apple, ChevronLeft, ChevronRight, Globe, Play } from "lucide-react";

interface Game {
  slug: string;
  title: string;
  genre: string;
  description: string;
  platforms: string[];
  /** Store pages and the browser version; add a link only once the page is live. */
  googlePlayUrl?: string;
  appStoreUrl?: string;
  webUrl?: string;
  /** Pixel size of each file in public/portfolio/<slug>/, in display order (1.webp, 2.webp, ...). */
  shots: [width: number, height: number][];
}

const games: Game[] = [
  {
    slug: "critterix",
    title: "Critterix: Monster Survival",
    genre: "Action roguelite",
    description:
      "Survive endless monster hordes in a 3D arena: pick a hero, level up, combine upgrades, unleash epic ultimates and bring down giant bosses.",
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
    platforms: ["iOS", "Android"],
    shots: [[1280, 720], [1280, 720], [1280, 720], [1280, 720], [1280, 720]],
  },
  {
    slug: "cat-farm",
    title: "Cat Farm",
    genre: "Casual farming",
    description:
      "A cozy one-finger farm run by a hard-working cat: grow vegetables, repair the mower, process the harvest in workshops and ship orders to the city.",
    platforms: ["iOS", "Android"],
    shots: [[653, 1280], [450, 882], [653, 1280], [653, 1280], [450, 760]],
  },
  {
    slug: "wild-dead-shot",
    title: "Wild Dead Shot",
    genre: "Top-down shooter",
    description:
      "A Wild West action shooter: clear rooms full of bandits, collect coins and upgrade your arsenal on the way to the boss.",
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
    platforms: ["Android"],
    shots: [[450, 800], [450, 800], [450, 800], [450, 800], [450, 800]],
  },
];

const shotSrc = (slug: string, index: number) => `/portfolio/${slug}/${index + 1}.webp`;

const isLandscape = ({ game, index }: { game: Game; index: number }) =>
  game.shots[index][0] > game.shots[index][1];

/** Every screenshot fits the card width; the viewer opens on click. */
function Screenshots({
  game,
  wide,
  onOpen,
}: {
  game: Game;
  wide: boolean;
  onOpen: (index: number) => void;
}) {
  const landscape = isLandscape({ game, index: 0 });
  // a half-width card has room for three portrait shots, the rest are reachable in the viewer
  const visible = landscape || wide ? game.shots.length : 3;
  const hidden = game.shots.length - visible;

  return (
    // flex-1 + content-center keeps the text of neighbouring cards level when media heights differ
    <div className="flex-1 content-center px-6 pt-6">
      <div
        className={
          landscape
            ? `grid grid-cols-2 gap-3 ${wide ? "lg:grid-cols-4" : "sm:grid-cols-4"}`
            : "flex items-start gap-2 sm:gap-3"
        }
      >
        {game.shots.slice(0, visible).map(([width, height], index) => (
          <button
            key={index}
            type="button"
            onClick={() => onOpen(index)}
            // portrait widths follow the aspect ratio, so the row ends up with one height
            style={landscape ? undefined : { flex: `${width / height} 1 0%` }}
            className={`relative min-w-0 overflow-hidden rounded-lg ${
              landscape && index === 0
                ? wide
                  ? "col-span-full lg:col-span-2 lg:row-span-2"
                  : "col-span-full"
                : ""
            }`}
          >
            <img
              src={shotSrc(game.slug, index)}
              alt={`${game.title} screenshot ${index + 1}`}
              width={width}
              height={height}
              loading="lazy"
              className="h-full w-full object-cover hover:scale-105 transition-transform duration-150"
            />
            {hidden > 0 && index === visible - 1 && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 text-2xl font-semibold text-white">
                +{hidden}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function StoreButtons({ game }: { game: Game }) {
  const links = [
    { url: game.googlePlayUrl, label: "Google Play", Icon: Play },
    { url: game.appStoreUrl, label: "App Store", Icon: Apple },
    { url: game.webUrl, label: "Play in browser", Icon: Globe },
  ].filter((link) => link.url);

  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3 mt-4">
      {links.map(({ url, label, Icon }) => (
        <Button key={label} asChild size="sm" className="bg-primary hover:bg-primary-hover">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <Icon className="w-4 h-4" />
            {label}
          </a>
        </Button>
      ))}
    </div>
  );
}

export function Portfolio() {
  const [viewer, setViewer] = useState<{ game: Game; index: number } | null>(null);

  const step = (delta: number) =>
    setViewer((current) => {
      if (!current) return current;
      const count = current.game.shots.length;
      return { ...current, index: (current.index + delta + count) % count };
    });

  return (
    <section id="portfolio" className="scroll-mt-6 sm:scroll-mt-0 py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-6">Our Gaming Portfolio</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Games we are building. Tap any screenshot to take a closer look.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {games.map((game, gameIndex) => {
            // with an odd number of games the first one takes a full row
            const wide = gameIndex === 0 && games.length % 2 === 1;

            return (
              // min-w-0 stops wide content from stretching the grid column
              <Card
                key={game.slug}
                className={`min-w-0 gap-0 overflow-hidden ${wide ? "lg:col-span-2" : ""}`}
              >
                <Screenshots game={game} wide={wide} onOpen={(index) => setViewer({ game, index })} />

                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={`/portfolio/${game.slug}/icon.webp`}
                      alt={`${game.title} icon`}
                      width={64}
                      height={64}
                      className="w-16 h-16 shrink-0 rounded-2xl border shadow-sm"
                    />
                    <div className="min-w-0">
                      <h3 className="text-2xl font-semibold">{game.title}</h3>
                      <div className="text-sm text-muted-foreground">{game.genre}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{game.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {game.platforms.map((platform) => (
                      <Badge key={platform} variant="secondary" className="text-xs">
                        {platform}
                      </Badge>
                    ))}
                  </div>
                  <StoreButtons game={game} />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Dialog open={viewer !== null} onOpenChange={(open) => !open && setViewer(null)}>
        {viewer && (
          <DialogContent
            aria-describedby={undefined}
            // portrait shots get a narrow window, landscape shots a wide one
            className={`p-4 ${isLandscape(viewer) ? "sm:max-w-5xl" : "sm:max-w-md"}`}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") step(-1);
              if (event.key === "ArrowRight") step(1);
            }}
          >
            <DialogTitle className="pr-8">{viewer.game.title}</DialogTitle>
            <img
              src={shotSrc(viewer.game.slug, viewer.index)}
              alt={`${viewer.game.title} screenshot ${viewer.index + 1}`}
              className="mx-auto h-auto max-h-[75vh] w-auto max-w-full rounded-lg"
            />
            <div className="flex items-center justify-center gap-6">
              <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className="p-2">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <span className="text-sm text-muted-foreground">
                {viewer.index + 1} / {viewer.game.shots.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className="p-2">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
