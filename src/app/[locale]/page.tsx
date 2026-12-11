import { isPrefixedLocaleCode } from "@/i18n/locales";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Placeholder for the route spike (T002). Replaced by the shared HomePage in T009.
export const metadata: Metadata = {
  title: "Locale spike",
  robots: { index: false, follow: false },
};

export default async function LocaleSpikePage({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isPrefixedLocaleCode(locale)) notFound();
  return (
    <main style={{ padding: "56px" }}>
      <p>
        Locale spike: <code>{locale}</code>
      </p>
    </main>
  );
}
