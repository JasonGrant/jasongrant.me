import "@/components/company-deck/slide-base.css";
import { petrona as petronaUpright } from "@/lib/petronaUpright";
import type { Metadata } from "next";
import styles from "./layout.module.css";

// Company decks (feature 012). Reached only through the /deck rewrite (src/middleware.ts). None
// of the site chrome mounts here, as on feature 008's deck: no header, footer, configuration bar,
// Ask Jason, command palette or click tracker; those live in (main)'s and /work's own layouts.
// Nothing here is indexed, archived, snippeted or given a social card (constitution v2.2.0,
// Company decks; contracts/routes.md).
export const metadata: Metadata = {
  title: { absolute: "Deck" },
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  openGraph: null,
  twitter: null,
  alternates: null,
};

export default function CompanyDeckLayout({ children }: { children: React.ReactNode }) {
  return <main className={`${styles.main} ${petronaUpright.variable}`}>{children}</main>;
}
