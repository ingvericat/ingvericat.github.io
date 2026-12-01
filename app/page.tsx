import type { Metadata } from "next";
import { pageMetadata, siteName, siteUrl } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Portfolio } from "@/components/Portfolio";
import { Footer } from "@/components/Footer";

const title = "Ingveri Cat | Mobile & Desktop Game Development Studio";
const description = "Ingveri Cat develops games for iOS, Android, PC and Mac. Explore our games and get in touch about game design and cross-platform development.";
const socialImage = { url: "/og/studio.webp", width: 1200, height: 630, alt: "Ingveri Cat mascot with a game controller" };

export const metadata: Metadata = {
  ...pageMetadata(title, description, "/"),
  title: { absolute: title },
  openGraph: { type: "website", siteName, url: "/", title, description, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl.href,
  logo: new URL("/favicon/web-app-manifest-512x512.png", siteUrl).href,
  sameAs: [
    "https://www.instagram.com/ingvericat/",
    "https://x.com/ingvericat",
    "https://www.linkedin.com/company/ingveri-cat/",
    "https://t.me/ingvericat_news",
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}
