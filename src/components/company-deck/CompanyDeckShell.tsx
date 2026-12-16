"use client";

import { useDeckKeyboard } from "@/components/deck/useDeckKeyboard";
import { rememberDeck } from "@/lib/decks/returnLink";
import { useRouter, useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import styles from "./CompanyDeckShell.module.css";
import { DeckBar } from "./DeckBar";
import { useDeckEvents } from "./deckEvents";
import { attachFilms, pauseFilmsOutside } from "./films";

export interface ShellSlide {
  id: string;
  title: string;
  html: string;
}

// Sets html.cdeck-js and --cdeck-scale before first paint, so the stage is already scaled (CLS 0),
// leaving room for the bar under it. Plain ES5, run while the HTML is parsed. Without scripting
// the frame stays a plain flowing block (constitution IV, presentation stage (d)). The same idea
// as feature 008's Stage, sized for the bar; 008's component is left untouched.
const BAR_PX = 48;
const SCALE_SCRIPT = `(function(){
  var d = document.documentElement;
  d.classList.add("cdeck-js");
  function fit() {
    var w = d.clientWidth, h = window.innerHeight - ${BAR_PX};
    d.style.setProperty("--cdeck-scale", String(Math.max(0.05, Math.min(w / 1920, h / 1080))));
  }
  fit();
  window.addEventListener("resize", fit);
})();`;

// The company-deck viewer (feature 012, contracts/routes.md "The deck shell"). Mounted once by the
// deck's layout, so it persists while the visitor moves between slides. Every slide is in the
// document; the one the address names is shown, the others are `hidden` (out of the
// accessibility tree too).
export function CompanyDeckShell({
  company,
  companyName,
  role,
  slides,
  css,
  children,
}: {
  company: string;
  companyName: string;
  role: string;
  slides: ShellSlide[];
  css: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const segment = useSelectedLayoutSegment();
  const rootRef = useRef<HTMLDivElement>(null);

  const index = useMemo(() => slides.findIndex((s) => s.id === segment), [slides, segment]);
  // React 19 rewrites innerHTML whenever the {__html} object is new, even with the same text, which
  // would reset a playing film on every slide change. One object per slide, for the deck's life.
  const markup = useMemo(() => slides.map((s) => ({ __html: s.html })), [slides]);
  const current = index >= 0 ? slides[index] : null;
  const total = slides.length;
  const hrefFor = (i: number) => `/deck/${company}/${role}/${slides[i].id}`;
  const prevHref = index > 0 ? hrefFor(index - 1) : null;
  const nextHref = index >= 0 && index < total - 1 ? hrefFor(index + 1) : null;

  const go = (href: string | null) => {
    if (href) router.push(href, { scroll: false });
  };

  useDeckKeyboard({
    onNext: () => go(nextHref),
    onPrev: () => go(prevHref),
    onFirst: () => go(hrefFor(0)),
    onLast: () => go(hrefFor(total - 1)),
    onReset: null,
    onEscape: () => {},
  });

  // Neighbours ahead of time, so a key press swaps instantly.
  useEffect(() => {
    if (prevHref) router.prefetch(prevHref);
    if (nextHref) router.prefetch(nextHref);
  }, [prevHref, nextHref, router]);

  // The site header offers a way back to the slide last shown (src/lib/decks/returnLink.ts).
  const currentId = current?.id ?? null;
  useEffect(() => {
    if (currentId) rememberDeck(company, role, currentId);
  }, [company, role, currentId]);

  // The reading funnel, for Jason's analytics (contracts/events.md).
  const slideIds = useMemo(() => slides.map((s) => s.id), [slides]);
  const onFilmPlay = useDeckEvents({ rootRef, company, role, index, slideIds });

  // The title names the slide and the company, never more.
  useEffect(() => {
    document.title = current ? `${current.title} · ${companyName}` : `Deck · ${companyName}`;
  }, [current, companyName]);

  // Drop the one-time ?u=1 the unlock handler adds (src/middleware.ts uses it to spot cookies
  // being off).
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has("u")) {
      url.searchParams.delete("u");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
  }, []);

  // Films play only when clicked (FR-014), and stop when their slide is left.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return attachFilms(root, onFilmPlay);
  }, [onFilmPlay]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on every slide change on purpose; the DOM it reads is updated by that change
  useEffect(() => {
    const root = rootRef.current;
    if (root) pauseFilmsOutside(root);
  }, [index]);

  return (
    <div className={`company-deck ${styles.root}`} ref={rootRef}>
      <style>{css}</style>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string, run before first paint so the scaled stage causes no layout shift */}
      <script dangerouslySetInnerHTML={{ __html: SCALE_SCRIPT }} />
      <div className={styles.viewport}>
        <div className={styles.frame}>
          {slides.map((s, i) => (
            <div
              key={s.id}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}: ${s.title}`}
              hidden={i !== index}
              // biome-ignore lint/security/noDangerouslySetInnerHtml: slide markup sanitized by scripts/deck-publish.mjs at publish time and served only to an unlocked visitor (research R8)
              dangerouslySetInnerHTML={markup[i]}
            />
          ))}
          {index < 0 ? <div className={styles.slide}>{children}</div> : children}
        </div>
      </div>
      <DeckBar
        company={company}
        position={index >= 0 ? index + 1 : null}
        total={total}
        title={current?.title ?? null}
        prevHref={prevHref}
        nextHref={nextHref}
      />
    </div>
  );
}
