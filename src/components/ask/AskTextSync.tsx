"use client";

import { useEffect } from "react";
import { setAskText, useAskText } from "./text";

/** Keeps the browser-side copy of the widget's text in step with the page's language. */
export function AskTextSync() {
  const text = useAskText();
  useEffect(() => {
    setAskText(text);
  }, [text]);
  return null;
}
