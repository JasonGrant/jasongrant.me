import { HomeJsonLd } from "@/components/chrome/HomeJsonLd";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Hero } from "@/components/home/Hero";
import { NowBlock } from "@/components/home/NowBlock";
import { WritingShelf } from "@/components/home/WritingShelf";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";

export function HomePage({ locale }: { locale: LocaleCode }) {
  const m = getMessages(locale);
  const f = createFormatter(locale);
  return (
    <>
      <HomeJsonLd locale={locale} />
      <Hero m={m.home} f={f} />
      <NowBlock m={m.home} chrome={m.chrome} f={f} />
      <FeaturedWork m={m} f={f} />
      <WritingShelf m={m} f={f} />
    </>
  );
}
