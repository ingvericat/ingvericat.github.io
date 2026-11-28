import { Apple, Globe, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Game } from "@/data/games";

export function StoreButtons({ game, size = "sm" }: { game: Game; size?: "sm" | "lg" }) {
  const links = [
    { url: game.googlePlayUrl, label: "Google Play", Icon: Play },
    { url: game.appStoreUrl, label: "App Store", Icon: Apple },
    { url: game.webUrl, label: "Play in browser", Icon: Globe },
  ].filter((link) => link.url);

  return (
    <>
      {links.map(({ url, label, Icon }) => (
        <Button key={label} asChild size={size} className="bg-primary hover:bg-primary-hover">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <Icon className="w-4 h-4" />
            {label}
          </a>
        </Button>
      ))}
    </>
  );
}
