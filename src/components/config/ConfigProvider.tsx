"use client";

import { useLocale } from "@/i18n/context";
import type { LocaleCode } from "@/i18n/locales";
import { localizedPath, splitLocalePath } from "@/i18n/paths";
import { useRouter } from "next/navigation";
import {
  type RefObject,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  useTransition,
} from "react";
import { DEFAULT_DEPTH } from "./depth";
import type { CvdKind, Depth, DockTabId, SimulationId, Theme } from "./types";

// The bar's state, persistence and transitions (data-model.md). One reducer; effects write the
// few things that must reach the page itself (theme, Ask Jason, hidden bar). A language change
// mounts a new tree in place, so the whole state is handed over in memory (research R17).

const KEY_THEME = "jg.theme";
const KEY_ASK = "jg.ask";
const KEY_BAR = "jg.bar";
const KEY_LAST_SIM = "jg.lastSim";

export interface DockState {
  order: DockTabId[];
  front: DockTabId | null;
  min: boolean;
}

export interface ConfigState {
  depth: Depth;
  theme: Theme;
  /** The theme to return to when "more contrast" stops. */
  themeBefore: Theme | null;
  langOn: boolean;
  sim: SimulationId | "off";
  lastSim: SimulationId;
  cvd: CvdKind;
  inspect: boolean;
  grid: boolean;
  selected: string | null;
  gatesOn: boolean;
  /** Checks that passed in the latest run of the live gates, or null before a run. */
  gatesPass: number | null;
  askJason: boolean;
  dock: DockState;
  /** Docked bar hidden by the visitor (persisted). */
  hidden: boolean;
  /** Overlay open, below the docking width. */
  overlayOpen: boolean;
  /** The Ask Jason panel or sheet is open; the bar is inert while it is. */
  chatOpen: boolean;
  /** The stored choices have been read. Until then nothing here may write to <html>: the
   *  pre-paint script has already set it, and the defaults would undo that for a frame. */
  ready: boolean;
}

const initial: ConfigState = {
  depth: DEFAULT_DEPTH,
  theme: "dark",
  themeBefore: null,
  langOn: false,
  sim: "off",
  lastSim: "cvd",
  cvd: "deutan",
  inspect: false,
  grid: false,
  selected: null,
  gatesOn: false,
  gatesPass: null,
  askJason: true,
  dock: { order: [], front: null, min: false },
  hidden: false,
  overlayOpen: false,
  chatOpen: false,
  ready: false,
};

// The state of the tree on screen, for the next one to start from when the language changes.
// Only effects write it, so it is always null on the server and while hydrating.
let live: { locale: LocaleCode; state: ConfigState } | null = null;

function handedOver(locale: LocaleCode): ConfigState | null {
  if (!live || live.locale === locale) return null;
  // Results and selections point at the old page's elements.
  return { ...live.state, selected: null, gatesPass: null, chatOpen: false, ready: true };
}

type Action =
  | { type: "hydrate"; patch: Partial<ConfigState> }
  | { type: "depth"; depth: Depth }
  | { type: "theme"; theme: Theme }
  | { type: "lang"; on: boolean }
  | { type: "sim"; sim: SimulationId | "off" }
  | { type: "cvd"; cvd: CvdKind }
  | { type: "inspect"; on: boolean }
  | { type: "grid"; on: boolean }
  | { type: "select"; id: string | null }
  | { type: "gates"; on: boolean }
  | { type: "gatesResult"; pass: number | null }
  | { type: "ask"; on: boolean }
  | { type: "front"; id: DockTabId }
  | { type: "min"; min: boolean }
  | { type: "hidden"; hidden: boolean }
  | { type: "overlay"; open: boolean }
  | { type: "chat"; open: boolean };

function addTab(dock: DockState, id: DockTabId): DockState {
  return {
    order: dock.order.includes(id) ? dock.order : [...dock.order, id],
    front: id,
    min: false,
  };
}

function removeTab(dock: DockState, id: DockTabId): DockState {
  const order = dock.order.filter((t) => t !== id);
  const front = dock.front === id ? (order[order.length - 1] ?? null) : dock.front;
  return { order, front, min: order.length === 0 ? false : dock.min };
}

function reducer(s: ConfigState, a: Action): ConfigState {
  switch (a.type) {
    case "hydrate":
      return { ...s, ...a.patch, ready: true };
    case "depth":
      return { ...s, depth: a.depth };
    case "theme":
      // A visitor's own pick also ends a "more contrast" simulation's claim on the theme.
      return { ...s, theme: a.theme, themeBefore: s.sim === "contrast" ? a.theme : s.themeBefore };
    case "lang":
      return {
        ...s,
        langOn: a.on,
        dock: a.on ? addTab(s.dock, "lang") : removeTab(s.dock, "lang"),
      };
    case "sim": {
      if (a.sim === s.sim) return s;
      let next: ConfigState = { ...s, sim: a.sim };
      // Leaving "more contrast": restore the theme it replaced.
      if (s.sim === "contrast" && a.sim !== "contrast") {
        next = { ...next, theme: s.themeBefore ?? s.theme, themeBefore: null };
      }
      if (a.sim === "off") {
        return { ...next, dock: removeTab(next.dock, "a11y") };
      }
      next = { ...next, lastSim: a.sim, dock: addTab(next.dock, "a11y") };
      if (a.sim === "contrast" && s.sim !== "contrast") {
        next = { ...next, themeBefore: s.theme, theme: "contrast" };
      }
      // Keyboard and screen reader own the page overlay, so Inspect stops.
      if (a.sim === "kbd" || a.sim === "sr") {
        next = {
          ...next,
          inspect: false,
          selected: null,
          grid: false,
          dock: removeTab(next.dock, "inspect"),
        };
        next = { ...next, dock: { ...next.dock, front: "a11y" } };
      }
      return next;
    }
    case "cvd":
      return { ...s, cvd: a.cvd };
    case "inspect": {
      if (a.on) {
        // Inspect while keyboard or screen reader runs: stop the simulation first.
        const stop = s.sim === "kbd" || s.sim === "sr";
        const base: ConfigState = stop ? { ...s, sim: "off", dock: removeTab(s.dock, "a11y") } : s;
        return { ...base, inspect: true, dock: addTab(base.dock, "inspect") };
      }
      return {
        ...s,
        inspect: false,
        selected: null,
        grid: false,
        dock: removeTab(s.dock, "inspect"),
      };
    }
    case "grid":
      return { ...s, grid: a.on };
    case "select":
      return { ...s, selected: a.id };
    case "gates":
      return {
        ...s,
        gatesOn: a.on,
        gatesPass: a.on ? s.gatesPass : null,
        dock: a.on ? addTab(s.dock, "gates") : removeTab(s.dock, "gates"),
      };
    case "gatesResult":
      return { ...s, gatesPass: a.pass };
    case "ask":
      return { ...s, askJason: a.on };
    case "front":
      return { ...s, dock: { ...s.dock, front: a.id, min: false } };
    case "min":
      return { ...s, dock: { ...s.dock, min: a.min } };
    case "hidden":
      return { ...s, hidden: a.hidden, overlayOpen: false };
    case "overlay":
      return { ...s, overlayOpen: a.open };
    case "chat":
      return { ...s, chatOpen: a.open, overlayOpen: a.open ? false : s.overlayOpen };
  }
}

export interface ConfigApi {
  state: ConfigState;
  /** The header's Configure button. Focus returns to it when the bar closes. */
  configureRef: RefObject<HTMLButtonElement | null>;
  setDepth: (d: Depth) => void;
  setTheme: (t: Theme) => void;
  setLang: (on: boolean) => void;
  /** Navigate to the same route in another language. */
  goLocale: (code: LocaleCode) => void;
  /** The language being switched to, until its page is on screen. */
  nextLocale: LocaleCode | null;
  /** This tree took over from another language, so nothing should animate in. */
  resumed: boolean;
  setSim: (s: SimulationId | "off") => void;
  setCvd: (c: CvdKind) => void;
  setInspect: (on: boolean) => void;
  setGrid: (on: boolean) => void;
  select: (id: string | null) => void;
  setGates: (on: boolean) => void;
  setGatesPass: (pass: number | null) => void;
  setAsk: (on: boolean) => void;
  frontTab: (id: DockTabId) => void;
  setMin: (min: boolean) => void;
  /** Turn off whatever opened this tab (the same as its switch). */
  closeTab: (id: DockTabId) => void;
  hideBar: () => void;
  showBar: () => void;
}

const Ctx = createContext<ConfigApi | null>(null);

function store(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function session(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLocale();
  const router = useRouter();
  const [resumed] = useState(() => handedOver(locale) !== null);
  const [state, dispatch] = useReducer(reducer, locale, (l) => handedOver(l) ?? initial);
  const [switching, startSwitch] = useTransition();
  const [target, setTarget] = useState<LocaleCode | null>(null);

  useEffect(() => {
    live = { locale, state };
  }, [locale, state]);

  // Read what the pre-paint script left behind, unless another language handed its state over.
  useEffect(() => {
    if (resumed) return;
    const html = document.documentElement;
    const ls = store();
    const ss = session();
    const theme = (html.getAttribute("data-site-theme") as Theme | null) ?? "dark";
    const patch: Partial<ConfigState> = {
      theme,
      askJason: ls?.getItem(KEY_ASK) !== "off",
      hidden: ls?.getItem(KEY_BAR) === "hidden",
    };
    const last = ss?.getItem(KEY_LAST_SIM) as SimulationId | null;
    if (last) patch.lastSim = last;
    dispatch({ type: "hydrate", patch });
  }, [resumed]);

  // Theme reaches the page through <html data-site-theme>. A short data-theme-fade window lets
  // colours ease for 180ms (FR-012); a visitor's pick is stored, a simulation's is not.
  const lastTheme = useRef<Theme | null>(null);
  useEffect(() => {
    if (!state.ready) return;
    const html = document.documentElement;
    if (lastTheme.current !== null && lastTheme.current !== state.theme) {
      html.setAttribute("data-theme-fade", "");
      window.setTimeout(() => html.removeAttribute("data-theme-fade"), 220);
    }
    lastTheme.current = state.theme;
    if (state.theme === "dark") html.removeAttribute("data-site-theme");
    else html.setAttribute("data-site-theme", state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
      meta.setAttribute(
        "content",
        getComputedStyle(html).getPropertyValue("--theme-color").trim() || "#15120d",
      );
  }, [state.theme, state.ready]);

  useEffect(() => {
    if (!state.ready) return;
    const html = document.documentElement;
    if (state.askJason) html.removeAttribute("data-ask");
    else html.setAttribute("data-ask", "off");
  }, [state.askJason, state.ready]);

  useEffect(() => {
    if (!state.ready) return;
    const html = document.documentElement;
    if (state.hidden) html.setAttribute("data-bar", "hidden");
    else html.removeAttribute("data-bar");
  }, [state.hidden, state.ready]);

  useEffect(() => {
    session()?.setItem(KEY_LAST_SIM, state.lastSim);
  }, [state.lastSim]);

  // The Ask Jason panel announces itself on <html>; this feature never imports the widget.
  useEffect(() => {
    const html = document.documentElement;
    const read = () =>
      dispatch({ type: "chat", open: html.getAttribute("data-ask-panel") === "open" });
    read();
    const mo = new MutationObserver(read);
    mo.observe(html, { attributes: true, attributeFilter: ["data-ask-panel"] });
    return () => mo.disconnect();
  }, []);

  // While the Ask Jason panel is open the bar is inert (ConfigBar), open popovers close because
  // they live in the top layer and would sit above the panel, and on a phone the bottom bar
  // minimizes when the sheet opens (ask-jason-toggle.md section 4).
  useEffect(() => {
    if (!state.chatOpen) return;
    for (const p of Array.from(document.querySelectorAll<HTMLElement>(":popover-open"))) {
      p.hidePopover();
    }
    if (window.matchMedia("(max-width: 767px)").matches) dispatch({ type: "min", min: true });
  }, [state.chatOpen]);

  const actions = useMemo<
    Omit<ConfigApi, "state" | "nextLocale" | "resumed" | "configureRef">
  >(() => {
    // The same route in another language, in place: the page keeps its scroll position.
    const goTo = (code: LocaleCode) => {
      const { path } = splitLocalePath(window.location.pathname);
      setTarget(code);
      startSwitch(() => {
        router.push(`${localizedPath(code, path)}${window.location.hash}`, { scroll: false });
      });
    };
    const setLang = (on: boolean) => {
      dispatch({ type: "lang", on });
      // Off returns to the English page; the tab goes with it.
      if (!on && locale !== "en") goTo("en");
    };
    const docked = () => window.matchMedia("(min-width: 1100px)").matches;
    return {
      setDepth: (depth) => dispatch({ type: "depth", depth }),
      setTheme: (theme) => {
        store()?.setItem(KEY_THEME, theme);
        dispatch({ type: "theme", theme });
      },
      setLang,
      goLocale: goTo,
      setSim: (sim) => dispatch({ type: "sim", sim }),
      setCvd: (cvd) => dispatch({ type: "cvd", cvd }),
      setInspect: (on) => dispatch({ type: "inspect", on }),
      setGrid: (on) => dispatch({ type: "grid", on }),
      select: (id) => dispatch({ type: "select", id }),
      setGates: (on) => dispatch({ type: "gates", on }),
      setGatesPass: (pass) => dispatch({ type: "gatesResult", pass }),
      setAsk: (on) => {
        const ls = store();
        if (on) ls?.removeItem(KEY_ASK);
        else ls?.setItem(KEY_ASK, "off");
        dispatch({ type: "ask", on });
      },
      frontTab: (id) => dispatch({ type: "front", id }),
      setMin: (min) => dispatch({ type: "min", min }),
      closeTab: (id) => {
        if (id === "lang") setLang(false);
        else if (id === "a11y") dispatch({ type: "sim", sim: "off" });
        else if (id === "inspect") dispatch({ type: "inspect", on: false });
        else dispatch({ type: "gates", on: false });
      },
      hideBar: () => {
        if (docked()) {
          store()?.setItem(KEY_BAR, "hidden");
          dispatch({ type: "hidden", hidden: true });
        } else {
          dispatch({ type: "overlay", open: false });
        }
      },
      showBar: () => {
        if (docked()) {
          store()?.removeItem(KEY_BAR);
          dispatch({ type: "hidden", hidden: false });
        } else {
          dispatch({ type: "overlay", open: true });
        }
      },
    };
  }, [locale, router]);

  const configureRef = useRef<HTMLButtonElement | null>(null);
  const nextLocale = switching ? target : null;
  const value = useMemo<ConfigApi>(
    () => ({ ...actions, state, nextLocale, resumed, configureRef }),
    [actions, state, nextLocale, resumed],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useConfig(): ConfigApi {
  const v = useContext(Ctx);
  if (!v) throw new Error("useConfig must be used inside <ConfigProvider>");
  return v;
}

/** The Ask Jason switch: on by default; only the off choice is stored (FR-027). */
export function useAskJasonEnabled(): boolean {
  return useConfig().state.askJason;
}

export function useSetAskJasonEnabled(): (on: boolean) => void {
  return useConfig().setAsk;
}

/** The depth the page is showing; blocks use it to decide whether they are collapsed. */
export function useDepth(): Depth {
  return useConfig().state.depth;
}
