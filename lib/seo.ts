import type { Metadata } from "next";

export const siteUrl = new URL("https://ingvericat.com");
export const siteName = "Ingveri Cat";

export const publicPages = [
  "/",
  "/careers/",
  "/privacy-policy/",
  "/terms-of-service/",
  "/cookie-policy/",
  "/privacy/taxi-city-stories/",
] as const;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return { title, description, alternates: { canonical: path } };
}
