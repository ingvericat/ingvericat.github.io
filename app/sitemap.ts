import type { MetadataRoute } from "next";
import { publicPages, siteUrl } from "@/lib/seo";
import { games } from "@/data/games";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...publicPages, ...games.map(({ slug }) => `/games/${slug}/`)].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
