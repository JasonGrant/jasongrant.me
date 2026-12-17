"use client";

import { useDeckKeyboard } from "@/components/deck/useDeckKeyboard";
import { rememberDeck } from "@/lib/decks/returnLink";
import { useRouter, useSelectedLayoutSegment } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./CompanyDeckShell.module.css";
import { DeckBar } from "./DeckBar";
import { useDeckEvents } from "./deckEvents";
import { type Films, createFilms } from "./films";
import { preloadMedia } from "./mediaPreload";

export interface ShellSlide {
  id: string;
  title: string;
  html: string;
}

// Sets html.cdeck-js, --cdeck-scale and --cstack-scale before first paint, so the stage, or on a
// phone the stack, is already scaled (CLS 0), leaving room for the bar under it. Plain ES5, run while the HTML is parsed. Without scripting
// the frame stays a plain flowing block (constitution IV, presentation stage (d)). The same idea
// as feature 008's Stage, sized for the bar; 008's component is left untouched.
const BAR_PX = 48;
const SCALE_SCRIPT = `(function(){
  var d = document.documentElement;
  d.classList.add("cdeck-js");
  function fit() {
    var w = d.clientWidth, h = window.innerHeight - ${BAR_PX};
    d.style.setProperty("--cdeck-scale", String(Math.max(0.05, Math.min(w / 1920, h / 1080))));
    d.style.setProperty("--cstack-scale", String(w / 1920));
  }
  fit();
  window.addEventListener("resize", fit);
})();`;

// Narrow portrait screens stack the slides (US6). The same query is in CompanyDeckShell.module.css
// and DeckBar.module.css.
const STACK_QUERY = "(max-width: 899px) and (orientation: portrait)";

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

  // Stack mode follows the screen; the first render matches the server's, then this takes over.
  const [stack, setStack] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(STACK_QUERY);
    const update = () => setStack(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  // In the stack, the slide being read (for deck_exit) is the top one at least half in view.
  const [stackIndex, setStackIndex] = useState(index);
  const reading = stack ? stackIndex : index;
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
  const events = useDeckEvents({ rootRef, company, role, index: reading, slideIds });

  // The deck's films (FR-014–FR-014l): one controller for the deck's life, told which slides are
  // showing. It holds the deck's one sound setting, so that lasts from slide to slide.
  const filmsRef = useRef<Films | null>(null);
  const eventsRef = useRef(events);
  eventsRef.current = events;
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const films = createFilms(root, {
      onFirstPlay: (name, film) => eventsRef.current.filmPlayed(name, film),
      onSoundOn: (name, film) => eventsRef.current.soundOn(name, film),
    });
    filmsRef.current = films;
    return () => {
      films.destroy();
      filmsRef.current = null;
    };
  }, []);
  // On the stage the current slide's film plays and every other stops (stacked: see below).
  useEffect(() => {
    if (!stack) filmsRef.current?.show(index >= 0 ? [index] : []);
  }, [stack, index]);

  // In the stack every slide is in the document and the accessibility tree; each counts as seen
  // once at least half of it is in view (contracts/events.md), and the topmost film so in view
  // plays.
  useEffect(() => {
    const root = rootRef.current;
    if (!stack || !root) return;
    const inView = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const i = Number((entry.target as HTMLElement).dataset.slideIndex);
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            inView.add(i);
            events.slideSeen(i);
          } else {
            inView.delete(i);
          }
        }
        if (inView.size > 0) setStackIndex(Math.min(...inView));
        filmsRef.current?.show([...inView].sort((a, b) => a - b));
      },
      { threshold: 0.5 },
    );
    for (const el of root.querySelectorAll("[data-slide-index]")) observer.observe(el);
    return () => observer.disconnect();
  }, [stack, events]);

  // In the stack, the slide the address names (and the keys) scroll it into view.
  useEffect(() => {
    if (!stack) return;
    if (index <= 0) {
      window.scrollTo({ top: 0 });
      return;
    }
    rootRef.current
      ?.querySelector(`[data-slide-index="${index}"]`)
      ?.scrollIntoView({ block: "start" });
  }, [stack, index]);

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

  // Every picture and film, in slide order, loads in the background while the first slide is read,
  // so later slides and films are already in the browser when the reader gets there.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const urls: string[] = [];
    for (const el of root.querySelectorAll<HTMLElement>("img[src], button.deck-film[data-film]")) {
      const url = el instanceof HTMLImageElement ? el.getAttribute("src") : el.dataset.film;
      if (url?.includes("/media/")) urls.push(url);
    }
    return preloadMedia(urls);
  }, []);

  return (
    <div className={`company-deck ${styles.root}`} ref={rootRef}>
      <style>{css}</style>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string, run before first paint so the scaled stage causes no layout shift */}
      <script dangerouslySetInnerHTML={{ __html: SCALE_SCRIPT }} />
      <p className={styles.banner}>Best viewed on a laptop, or turn your phone sideways.</p>
      <div className={styles.viewport}>
        <div className={styles.frame}>
          {slides.map((s, i) => (
            <div
              key={s.id}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}: ${s.title}`}
              data-slide-index={i}
              hidden={!stack && i !== index}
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
