"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StoreButtons } from "@/components/StoreButtons";
import { games, isLandscape, shotSrc, type Game } from "@/data/games";

/**
 * A 16:9 mosaic, so media, titles and buttons line up between neighbouring cards:
 * 2x2 for landscape shots, three columns for portrait ones. The rest are on the game page.
 */
function Screenshots({ game }: { game: Game }) {
  const landscape = isLandscape(game);
  const visible = landscape ? 4 : 3;
  const hidden = game.shots.length - visible;

  return (
    <div
      className={`grid aspect-video gap-2 ${
        landscape ? "grid-cols-2 grid-rows-2" : "grid-cols-3 grid-rows-1"
      }`}
    >
      {game.shots.slice(0, visible).map(([width, height, alt], index) => (
        <div key={index} className="relative min-h-0 min-w-0 overflow-hidden rounded-lg">
          {/* absolute: the file's own size must not stretch the grid cell */}
          <img
            src={shotSrc(game.slug, index)}
            srcSet={width > 400 ? `${shotSrc(game.slug, index, 400)} 400w, ${shotSrc(game.slug, index)} ${width}w` : undefined}
            sizes={landscape ? "(min-width: 1024px) 340px, 45vw" : "(min-width: 1024px) 225px, 30vw"}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-150"
          />
          {hidden > 0 && index === visible - 1 && (
            <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-2xl font-semibold text-white">
              +{hidden}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function Portfolio() {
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
            Games we are building. Pick one to learn more.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {games.map((game) => (
            // min-w-0 stops wide content from stretching the grid column
            <Card key={game.slug} className="min-w-0 gap-0 overflow-hidden">
              <CardContent className="flex flex-1 flex-col p-6">
                <Link href={`/games/${game.slug}/`} className="group">
                  <Screenshots game={game} />
                  <div className="flex items-center gap-4 mt-6 mb-4">
                    <img
                      src={`/portfolio/${game.slug}/icon.webp`}
                      alt=""
                      width={64}
                      height={64}
                      className="w-16 h-16 shrink-0 rounded-2xl border shadow-sm"
                    />
                    <div className="min-w-0">
                      <h3 className="text-2xl font-semibold group-hover:text-primary transition-colors">
                        {game.title}
                      </h3>
                      <div className="text-sm text-muted-foreground">{game.genre}</div>
                    </div>
                  </div>
                </Link>
                <p className="text-muted-foreground mb-4">{game.description}</p>
                {/* mt-auto pins badges and buttons to the bottom of equally tall cards */}
                <div className="mt-auto flex flex-wrap gap-2">
                  {game.platforms.map((platform) => (
                    <Badge key={platform} variant="secondary" className="text-xs">
                      {platform}
                    </Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mt-4">
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/games/${game.slug}/`} aria-label={`More about ${game.title}`}>
                      Details
                    </Link>
                  </Button>
                  <StoreButtons game={game} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
