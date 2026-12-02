import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GameGallery } from "@/components/GameGallery";
import { StoreButtons } from "@/components/StoreButtons";
import { Badge } from "@/components/ui/badge";
import { games } from "@/data/games";
import { pageMetadata, siteName } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// static export: one page per game, nothing else
export const dynamicParams = false;

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = games.find((item) => item.slug === slug);
  if (!game) return {};

  const path = `/games/${slug}/`;
  const title = game.seoTitle ?? game.title;
  const socialTitle = `${title} | ${siteName}`;
  const description = game.description;
  const image = { url: `/og/${slug}.webp`, width: 1200, height: 630, alt: game.shots[0][2] };

  return {
    ...pageMetadata(title, description, path),
    openGraph: { type: "website", siteName, url: path, title: socialTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const game = games.find((item) => item.slug === slug);
  if (!game) notFound();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto max-w-5xl px-6 pt-32 sm:pt-28 pb-20">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          All games
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
          <img
            src={`/portfolio/${game.slug}/icon.webp`}
            alt={`${game.title} icon`}
            width={112}
            height={112}
            className="w-28 h-28 shrink-0 rounded-3xl border shadow-sm"
          />
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">{game.title}</h1>
            <div className="text-muted-foreground mb-3">{game.genre}</div>
            <div className="flex flex-wrap gap-2">
              {game.platforms.map((platform) => (
                <Badge key={platform} variant="secondary" className="text-xs">
                  {platform}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-4 empty:hidden">
              <StoreButtons game={game} size="lg" />
            </div>
          </div>
        </div>

        <GameGallery game={game} />

        <div className="grid md:grid-cols-2 gap-10 mt-12">
          <section>
            <h2 className="text-2xl font-semibold mb-4">About the game</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{game.description}</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold mb-4">Features</h2>
            <ul className="flex flex-col gap-3">
              {game.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <Check className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="border-t mt-16 pt-10">
          <h2 className="text-2xl font-semibold mb-6">More games</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {games
              .filter((item) => item.slug !== game.slug)
              .map((item) => (
                <Link key={item.slug} href={`/games/${item.slug}/`} className="group flex flex-col items-center gap-3 text-center">
                  <img
                    src={`/portfolio/${item.slug}/icon.webp`}
                    alt=""
                    width={80}
                    height={80}
                    loading="lazy"
                    className="w-20 h-20 rounded-2xl border shadow-sm"
                  />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">{item.title}</span>
                </Link>
              ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
