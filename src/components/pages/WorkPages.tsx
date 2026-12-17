import { CompanyPage as CompanyView } from "@/components/work/CompanyPage";
import { LongformPage } from "@/components/work/LongformPage";
import { ProductPage } from "@/components/work/ProductPage";
import { StudioPage } from "@/components/work/StudioPage";
import { WorkChrome } from "@/components/work/WorkChrome";
import type { LocaleCode } from "@/i18n/locales";
import { builtEntryByPath } from "@/lib/work";
import { WorkJsonLd } from "@/lib/workJsonLd";
import { notFound } from "next/navigation";

// The pages under /work, shared by the three route trees: the company pages at /work/<company>
// (feature 013), and everything under /work/hypoth through one optional catch-all (011 research
// R6). A draft is not found. /work itself redirects to Experience (next.config.mjs).

const treePath = (path: string[] | undefined) => ["/work/hypoth", ...(path ?? [])].join("/");

const companyEntry = (company: string) => {
  const entry = builtEntryByPath(`/work/${company}`);
  return entry?.kind === "company" ? entry : undefined;
};

/** A company page. An unknown company, an old flat study address among them, is a 404. */
export function CompanyPage({ company, locale }: { company: string; locale: LocaleCode }) {
  const entry = companyEntry(company);
  if (!entry) notFound();
  return (
    <>
      <WorkJsonLd entry={entry} locale={locale} />
      <CompanyView entry={entry} locale={locale} />
    </>
  );
}

export function WorkTreePage({ path, locale }: { path: string[] | undefined; locale: LocaleCode }) {
  const entry = builtEntryByPath(treePath(path));
  if (!entry) notFound();
  return (
    <>
      <WorkJsonLd entry={entry} locale={locale} />
      {entry.kind === "studio" ? (
        <StudioPage entry={entry} locale={locale} />
      ) : entry.kind === "product" ? (
        <ProductPage entry={entry} locale={locale} />
      ) : (
        <LongformPage entry={entry} locale={locale} />
      )}
    </>
  );
}

export function CompanyChrome({
  company,
  ...props
}: { company: string; locale: LocaleCode; children: React.ReactNode }) {
  return <WorkChrome entry={companyEntry(company)} {...props} />;
}

export function WorkTreeChrome({
  path,
  ...props
}: { path: string[] | undefined; locale: LocaleCode; children: React.ReactNode }) {
  return <WorkChrome entry={builtEntryByPath(treePath(path))} {...props} />;
}
