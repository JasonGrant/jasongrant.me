"use client";

import { type ConfigApi, useAskJasonEnabled, useConfig } from "@/components/config/ConfigProvider";
import { buildPaletteItems } from "@/content/palette";
import { useLocale } from "@/i18n/context";
import { splitLocalePath } from "@/i18n/paths";
import { trackPaletteAction } from "@/lib/analytics";
import { useAskArmed } from "@/lib/askArmed";
import { CMDK_OPEN_EVENT, dispatchOpenAskJason, useEscape, useGlobalCmdK } from "@/lib/keyboard";
import type { CommandPaletteItem, PaletteAction } from "@/types/content";
import classNames from "classnames";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./CommandPalette.module.css";

function runAction(action: PaletteAction, router: ReturnType<typeof useRouter>, cfg: ConfigApi) {
  switch (action.kind) {
    case "scroll-to": {
      if (typeof window === "undefined") return;
      if (splitLocalePath(window.location.pathname).path === "/") {
        const el = document.getElementById(action.targetId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.location.hash = `#${action.targetId}`;
      } else {
        router.push(`/#${action.targetId}`);
      }
      return;
    }
    case "navigate":
      router.push(action.href);
      return;
    case "open-external":
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    case "copy":
      navigator.clipboard?.writeText(action.value).catch(() => {});
      return;
    case "view-source":
      window.open(`view-source:${window.location.href}`, "_blank");
      return;
    case "open-ask-jason":
      dispatchOpenAskJason();
      return;
    case "config": {
      const { state } = cfg;
      switch (action.op) {
        case "theme:dark":
          return cfg.setTheme("dark");
        case "theme:light":
          return cfg.setTheme("light");
        case "theme:contrast":
          return cfg.setTheme("contrast");
        case "toggle:lang":
          return cfg.setLang(!state.langOn);
        case "toggle:a11y":
          return cfg.setSim(state.sim === "off" ? state.lastSim : "off");
        case "toggle:inspect":
          return cfg.setInspect(!state.inspect);
        case "toggle:gates":
          return cfg.setGates(!state.gatesOn);
        case "toggle:ask":
          return cfg.setAsk(!state.askJason);
      }
    }
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<Element | null>(null);
  const router = useRouter();
  const askArmed = useAskArmed();
  const askOn = useAskJasonEnabled();
  const cfg = useConfig();
  const { locale, chrome, work } = useLocale();
  const paletteItems = useMemo(
    () => buildPaletteItems(chrome, locale, work),
    [chrome, locale, work],
  );

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  useGlobalCmdK(toggle);
  useEscape(close, open);

  useEffect(() => {
    const onOpen = () => {
      triggerRef.current = document.activeElement;
      setOpen(true);
    };
    window.addEventListener(CMDK_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CMDK_OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIdx(0);
      // On touch devices, auto-focusing the input raises the soft keyboard.
      // That breaks list scrolling on iOS (keyboard masks gesture area) and
      // the palette is primarily a tap-to-navigate surface on mobile anyway.
      // Desktop users still get instant search-as-you-type focus.
      const isTouch = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
      if (!isTouch) {
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    } else if (triggerRef.current instanceof HTMLElement) {
      triggerRef.current.focus();
      triggerRef.current = null;
    }
  }, [open]);

  // Lock body scroll while open. On iOS Safari, `overflow: hidden` on body
  // also breaks inner scroll containers (the palette list), so we use the
  // position:fixed pattern that pins the body in place without disabling
  // scrollable descendants. Restores the prior scroll position on close.
  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    const body = document.body;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
    };
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.left = prev.left;
      body.style.right = prev.right;
      body.style.width = prev.width;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  const onQueryChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setIdx(0);
  }, []);

  // Keep the highlighted palette item in view when arrow-key nav drives it
  // outside the visible scroll area of the listbox.
  useEffect(() => {
    if (!open) return;
    const el = document.getElementById(`cmdk-item-${idx}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [idx, open]);

  const filtered = useMemo<CommandPaletteItem[]>(() => {
    const q = query.trim().toLowerCase();
    // "Ask Jason" appears only where the widget is available in this browser.
    const items = paletteItems.filter(
      (it) => it.action.kind !== "open-ask-jason" || (askArmed && askOn),
    );
    if (!q) return items;
    return items.filter((it) => `${it.label} ${it.group} ${it.hint}`.toLowerCase().includes(q));
  }, [query, askArmed, askOn, paletteItems]);

  const run = useCallback(
    (item: CommandPaletteItem) => {
      setOpen(false);
      trackPaletteAction(item.group, item.label);
      setTimeout(() => runAction(item.action, router, cfg), 50);
    },
    [router, cfg],
  );

  const onInputKey = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setIdx((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const target = filtered[idx];
        if (target) run(target);
      }
    },
    [filtered, idx, run],
  );

  if (!open) return null;

  const groups: { name: string; items: Array<CommandPaletteItem & { _i: number }> }[] = [];
  let lastGroup: string | null = null;
  let flatIdx = 0;
  for (const it of filtered) {
    if (it.group !== lastGroup) {
      groups.push({ name: it.group, items: [] });
      lastGroup = it.group;
    }
    groups[groups.length - 1].items.push({ ...it, _i: flatIdx });
    flatIdx++;
  }

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: backdrop is a click-anywhere-to-close target; Escape is handled by useEscape()
    <div
      className={styles.backdrop}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={chrome.palette.dialog}
    >
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: card-level onClick only stops propagation; all real key handling lives on the input */}
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        <div className={styles.inputWrap}>
          <span className={styles.prompt} aria-hidden="true">
            ›
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={onQueryChange}
            onKeyDown={onInputKey}
            placeholder={chrome.palette.placeholder}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            enterKeyHint="go"
            className={styles.input}
            aria-label={chrome.palette.search}
            aria-activedescendant={filtered[idx] ? `cmdk-item-${idx}` : undefined}
            aria-controls="cmdk-list"
          />
          <button
            type="button"
            className={styles.kbd}
            onClick={close}
            aria-label={chrome.palette.close}
          >
            {chrome.palette.escape}
          </button>
        </div>
        <div className={styles.list} id="cmdk-list" role="listbox">
          {groups.length === 0 && <div className={styles.empty}>{chrome.palette.noMatches}</div>}
          {groups.map((g) => (
            <div key={g.items[0]._i} className={styles.group}>
              <div className={styles.groupLabel}>
                {chrome.palette.groups[g.name as keyof typeof chrome.palette.groups] ?? g.name}
              </div>
              {g.items.map((it) => (
                <button
                  key={`${g.name}-${it.label}`}
                  id={`cmdk-item-${it._i}`}
                  type="button"
                  role="option"
                  aria-selected={it._i === idx}
                  className={classNames(styles.item, { [styles.active]: it._i === idx })}
                  onMouseEnter={() => setIdx(it._i)}
                  onClick={() => run(it)}
                >
                  <span>{it.label}</span>
                  <span className={styles.hint}>{it.hint}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.foot}>
          <span>{chrome.palette.navigateHint}</span>
          <span>{chrome.palette.selectHint}</span>
          <span className={styles.footEnd}>{chrome.palette.credit}</span>
        </div>
      </div>
    </div>
  );
}
