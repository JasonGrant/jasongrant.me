import { LongformPage } from "@/components/work/LongformPage";
import { ProductPage } from "@/components/work/ProductPage";
import { StudioPage } from "@/components/work/StudioPage";
import { WorkChrome } from "@/components/work/WorkChrome";
import { WorkIndex } from "@/components/work/WorkIndex";
import type { LocaleCode } from "@/i18n/locales";
import { builtEntryByPath } from "@/lib/work";
import { WorkJsonLd } from "@/lib/workJsonLd";
import { notFound } from "next/navigation";

// The pages under /work, shared by the three route trees: the index at /work, and everything
// under /work/hypoth through one optional catch-all (research R6). A draft is not found.

const treePath = (path: string[] | undefined) => ["/work/hypoth", ...(path ?? [])].join("/");

export function WorkIndexPage({ locale }: { locale: LocaleCode }) {
  if (!builtEntryByPath("/work")) notFound();
  return <WorkIndex locale={locale} />;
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

export function WorkIndexChrome(props: { locale: LocaleCode; children: React.ReactNode }) {
  return <WorkChrome entry={builtEntryByPath("/work")} {...props} />;
}

export function WorkTreeChrome({
  path,
  ...props
}: { path: string[] | undefined; locale: LocaleCode; children: React.ReactNode }) {
  return <WorkChrome entry={builtEntryByPath(treePath(path))} {...props} />;
}
