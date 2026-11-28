"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { isLandscape, shotSrc, type Game } from "@/data/games";

/** All screenshots of one game; tapping one opens the full-size viewer. */
export function GameGallery({ game }: { game: Game }) {
  const [viewer, setViewer] = useState<number | null>(null);
  const landscape = isLandscape(game);
  const count = game.shots.length;

  const step = (delta: number) =>
    setViewer((index) => (index === null ? index : (index + delta + count) % count));

  return (
    <>
      <div
        className={`grid gap-3 ${
          landscape ? "sm:grid-cols-2" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
        }`}
      >
        {game.shots.map(([width, height], index) => (
          <button
            key={index}
            type="button"
            onClick={() => setViewer(index)}
            // an odd landscape set starts with a full-width shot
            className={`relative overflow-hidden rounded-lg ${
              landscape
                ? `aspect-video ${index === 0 && count % 2 === 1 ? "sm:col-span-2" : ""}`
                : "aspect-[9/16]"
            }`}
          >
            <img
              src={shotSrc(game.slug, index)}
              alt={`${game.title} screenshot ${index + 1}`}
              width={width}
              height={height}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover hover:scale-105 transition-transform duration-150"
            />
          </button>
        ))}
      </div>

      <Dialog open={viewer !== null} onOpenChange={(open) => !open && setViewer(null)}>
        {viewer !== null && (
          <DialogContent
            aria-describedby={undefined}
            // portrait shots get a narrow window, landscape shots a wide one
            className={`p-4 ${isLandscape(game, viewer) ? "sm:max-w-5xl" : "sm:max-w-md"}`}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") step(-1);
              if (event.key === "ArrowRight") step(1);
            }}
          >
            <DialogTitle className="pr-8">{game.title}</DialogTitle>
            <img
              src={shotSrc(game.slug, viewer)}
              alt={`${game.title} screenshot ${viewer + 1}`}
              className="mx-auto h-auto max-h-[75vh] w-auto max-w-full rounded-lg"
            />
            <div className="flex items-center justify-center gap-6">
              <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className="p-2">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <span className="text-sm text-muted-foreground">
                {viewer + 1} / {count}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className="p-2">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
