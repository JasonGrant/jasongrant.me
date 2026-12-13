import { site } from "@/content/site";
import { LOCALES } from "@/i18n/locales";
import { absoluteUrl } from "@/i18n/paths";
import type { MetadataRoute } from "next";

// The four listed pages in all seven languages: 28 URLs, each with the seven alternates and
// x-default. Unlisted study routes and their translations stay out (FR-018).
const PAGES: {
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/experience", changeFrequency: "monthly", priority: 0.8 },
  { path: "/writing", changeFrequency: "weekly", priority: 0.8 },
  { path: "/colophon", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.flatMap(({ path, changeFrequency, priority }) => {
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
