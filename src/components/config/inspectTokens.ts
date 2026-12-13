// Maps computed styles back to the design tokens in src/styles/tokens.css, so the Inspect panel
// shows token names rather than raw values (FR-023). scripts/check-inspect-data.mjs asserts that
// every name listed here exists in tokens.css.

export const COLOR_TOKENS = [
  "--ink",
  "--ink-soft",
  "--ink-mute",
  "--accent",
  "--accent-strong",
  "--accent-soft",
  "--danger",
  "--bg",
  "--bg-elev",
] as const;

export const TYPE_TOKENS = ["--fs-hero", "--fs-h2", "--fs-body", "--fs-meta"] as const;

export const SPACE_TOKENS = [
  "--sp-1",
  "--sp-2",
  "--sp-3",
  "--sp-4",
  "--sp-5",
  "--sp-6",
  "--sp-7",
  "--sp-8",
  "--sp-9",
  "--sp-10",
] as const;

function probe(prop: "color" | "fontSize" | "paddingTop", token: string): string {
  const el = document.createElement("span");
  el.style[prop] = `var(${token})`;
  el.style.position = "absolute";
  el.style.visibility = "hidden";
  document.body.appendChild(el);
  const v = getComputedStyle(el)[prop];
  el.remove();
  return v;
}

function colorToken(value: string): string | null {
  if (!value || value === "rgba(0, 0, 0, 0)" || value === "transparent") return null;
  for (const t of COLOR_TOKENS) if (probe("color", t) === value) return t;
  return null;
}

function typeToken(px: string): string | null {
  for (const t of TYPE_TOKENS) if (probe("fontSize", t) === px) return t;
  return null;
}

function spaceToken(px: string): string | null {
  for (const t of SPACE_TOKENS) if (probe("paddingTop", t) === px) return t;
  return null;
}

export interface Described {
  size: string;
  type: { value: string; token: string | null; family: string };
  color: {
    text: { value: string; token: string | null };
    background: { value: string; token: string | null } | null;
  };
  spacing: { side: string; value: string; token: string | null }[];
}

export function describe(el: HTMLElement): Described {
  const cs = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  const bg = cs.backgroundColor;
  const hasBg = bg && bg !== "rgba(0, 0, 0, 0)";
  const sides: [string, string][] = [
    ["padding-top", cs.paddingTop],
    ["padding-right", cs.paddingRight],
    ["padding-bottom", cs.paddingBottom],
    ["padding-left", cs.paddingLeft],
    ["gap", cs.rowGap],
  ];
  return {
    size: `${Math.round(r.width)} × ${Math.round(r.height)}`,
    type: {
      value: cs.fontSize,
      token: typeToken(cs.fontSize),
      family: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim().replace(/ Web$/, ""),
    },
    color: {
      text: { value: cs.color, token: colorToken(cs.color) },
      background: hasBg ? { value: bg, token: colorToken(bg) } : null,
    },
    spacing: sides
      .filter(([, v]) => v && v !== "0px" && v !== "normal")
      .map(([side, v]) => ({ side, value: v, token: spaceToken(v) })),
  };
}
