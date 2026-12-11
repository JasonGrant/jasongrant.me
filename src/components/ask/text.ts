"use client";

// The widget's words in the page's language. React components read them from the locale
// context (useAskText); the event-time code in actions.ts, which runs outside React and only
// in the browser, reads the copy that AskTextSync keeps current.
import { useLocale } from "@/i18n/context";
import { fill } from "@/i18n/fill";
import type { Messages } from "@/i18n/messages/en";
import { ask as enAsk } from "@/i18n/messages/en/ask";

export type AskText = Messages["ask"];

let current: AskText = enAsk;

export function setAskText(text: AskText): void {
  current = text;
}

export function askText(): AskText {
  return current;
}

export function useAskText(): AskText {
  return useLocale().ask;
}

export { fill };
