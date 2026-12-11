// Server-side catalog lookup. Server components call getMessages(locale); client components
// receive only the slice they need as props (research R2), so the other languages never ship
// to the browser. Do not import this file from a client component.
import { type LocaleCode, isLocaleCode } from "./locales";
import { messages as de } from "./messages/de";
import { type Messages, messages as en } from "./messages/en";
import { messages as es } from "./messages/es";
import { messages as fr } from "./messages/fr";
import { messages as it } from "./messages/it";
import { messages as ko } from "./messages/ko";
import { messages as pt } from "./messages/pt";

const catalogs: Record<LocaleCode, Messages> = { en, fr, de, es, pt, it, ko };

export function getMessages(code: LocaleCode): Messages {
  return catalogs[code];
}

export function asLocaleCode(value: string): LocaleCode {
  return isLocaleCode(value) ? value : "en";
}

/** A catalog value that may need the formatter (a string or a function of it). */
export type Msg = string | ((f: import("./format").Formatter) => string);

export function msg(value: Msg, f: import("./format").Formatter): string {
  return typeof value === "function" ? value(f) : value;
}
