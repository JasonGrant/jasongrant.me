"use client";

import { SiteLink } from "@/components/primitives/SiteLink";
import { createContext, useContext } from "react";
import styles from "./NotFoundPage.module.css";

export interface NotFoundText {
  code: string;
  headline: string;
  intro: string;
  back: string;
  /** The home page in this language. */
  home: string;
}

const Ctx = createContext<NotFoundText | null>(null);

/** Carries the 404's words from a layout, which knows the language, to its not-found page,
 *  which is given no params. One tree serves five languages (feature 011, research R13). */
export function NotFoundProvider({
  text,
  children,
}: { text: NotFoundText; children: React.ReactNode }) {
  return <Ctx.Provider value={text}>{children}</Ctx.Provider>;
}

export function NotFoundView({ text }: { text: NotFoundText }) {
  return (
    <main className={styles.wrap}>
      <p className={styles.code}>{text.code}</p>
      <h1 className={styles.headline}>{text.headline}</h1>
      <p className={styles.intro}>{text.intro}</p>
      <SiteLink href={text.home} className={styles.back}>
        {text.back}
      </SiteLink>
    </main>
  );
}

export function NotFoundFromContext() {
  const text = useContext(Ctx);
  if (!text) throw new Error("NotFoundFromContext must be used inside <NotFoundProvider>");
  return <NotFoundView text={text} />;
}
