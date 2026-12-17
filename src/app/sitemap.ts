import { LOCALES } from "@/i18n/locales";
import { absoluteUrl } from "@/i18n/paths";
import { releasedEntries } from "@/lib/work";
import type { MetadataRoute } from "next";

// The fixed pages and every released page under /work, in all seven languages, each with
// the seven alternates and x-default. Draft and unlisted pages stay out (constitution v2.0.0).
interface Page {
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}

const PAGES: readonly Page[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/experience", changeFrequency: "monthly", priority: 0.8 },
  { path: "/writing", changeFrequency: "weekly", priority: 0.8 },
  { path: "/colophon", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // Company pages change as studies are released; studies themselves rarely do (feature 013).
  const work = releasedEntries().map(
    (e): Page => ({
      path: e.path,
      changeFrequency: e.kind === "company" ? "monthly" : "yearly",
      priority: e.kind === "company" ? 0.8 : 0.7,
    }),
  );
  return [...PAGES, ...work].flatMap(({ path, changeFrequency, priority }) => {
    const languages: Record<string, string> = {};
    for (const l of LOCALES) languages[l.code] = absoluteUrl(l.code, path);
    languages["x-default"] = absoluteUrl("en", path);
    return LOCALES.filter((l) => !l.noindex).map((l) => ({
      url: absoluteUrl(l.code, path),
      lastModified: now,
      changeFrequency,
      priority: l.code === "en" ? priority : Math.max(priority - 0.1, 0.1),
      alternates: { languages },
    }));
  });
}
