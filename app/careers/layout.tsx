import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Game Development Careers",
  "Explore remote Unity developer and 3D artist roles at Ingveri Cat and learn how to apply.",
  "/careers/",
);

export default function CareersLayout({ children }: { children: ReactNode }) {
  return children;
}
