import type { LocaleCode } from "@/i18n/locales";
import { localizedPath } from "@/i18n/paths";
import { getMessages } from "@/i18n/t";
import { type NotFoundText, NotFoundView } from "./NotFoundContext";

export function notFoundText(locale: LocaleCode): NotFoundText {
  return { ...getMessages(locale).chrome.notFound, home: localizedPath(locale, "/") };
}

export function NotFoundPage({ locale }: { locale: LocaleCode }) {
  return <NotFoundView text={notFoundText(locale)} />;
}
