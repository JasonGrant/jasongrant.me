# Contract: Ask Jason and the configuration bar (between 010 and 009)

Spec 009 owns Ask Jason: its bottom-centre input, its panel and sheet, answers, sources, limits
and its build-time flag. This feature owns three things only: a switch, two layout variables, and
the rule for who is on top.

## 1. The row

- The Ask Jason row renders only when `useAskArmed()` from `src/lib/askArmed.ts` is true: mode
  `on`, or mode `private` after the key check has armed this browser. This is the same test the
  command palette uses for its Ask Jason item.
- In an `off` build, and in a `private` build before arming, the bar has six rows. The server
  HTML never contains the row in `off` or `private`; in `on` it does.
- The row's root carries `data-config-ask-row`. `scripts/check-ask-jason-bundle.mjs` adds that
  string to its markers for `off` and `private` first-load HTML.
- Info popover for the row is owned by this feature. Evidence today: the hypoth.ai "AI product
  craft" study (public link while hypoth.ai is live).

## 2. The switch

```ts
// src/components/config/ConfigProvider.tsx
export function useAskJasonEnabled(): boolean;                 // true by default
export function useSetAskJasonEnabled(): (on: boolean) => void;
```

- Default on. Turning it off writes `jg.ask=off` to `localStorage`; turning it on removes the
  key. Only the off choice is stored (FR-027).
- The pre-paint script sets `data-ask="off"` on `<html>` when the key is present, so 009's input
  is hidden by CSS from the first paint with no layout shift.
- When the value turns off, 009 closes an open panel or sheet and returns focus to the switch.
- The command-palette Ask Jason item is hidden while the switch is off.
- 009 reads the value through the hook inside its client root; `src/components/ask/` gains no
  import from the configuration bar's components other than these two hooks.

## 3. Layout variables

`ConfigProvider` keeps two custom properties on `<html>`. Both default to `0px` in `globals.css`,
so 009 behaves exactly as today wherever this feature is absent (the deck never has them set).

| Variable | Value | Set when |
|----------|-------|----------|
| `--bar-w` | `296px` | The bar is docked (1100px and wider, not hidden). Reserved by a media query before first paint. |
| `--dock-h` | The bottom bar's rendered height | A tab is open. Tab row only when minimized. `0px` with no tabs. |

009's changes, limited to `Bar.module.css` and the `.ask-reserve` rule in `globals.css`:

- `bottom: max(24px, var(--dock-h, 0px) + 12px)`: 24px from the window, half that above an open
  bottom bar. On a phone, 16px plus the safe-area inset, and 8px above the bar.
- The blur around the input sits at z-index 17, under the bottom bar, so it never blurs the tabs.
- The input centres in `100% - var(--bar-w, 0px)`, so it sits over the page column, not under
  the bar.
- `.ask-reserve` bottom padding adds `var(--dock-h, 0px)`.
- The input's `bottom` transitions with the bottom bar's own 320ms and
  `cubic-bezier(.32, .72, 0, 1)`, toward a height published once, so the two move as one. It is
  instant under reduced motion. No other 009 motion changes.

## 4. Who is on top

| Surface | `z-index` |
|---------|-----------|
| Configuration bar, bottom bar, Configure button | 18 |
| 009 input halo and input | 19, 20 (today's values) |
| 009 panel and sheet | 30 (today's value) |

- Tablets and desktops: the open panel (400px, right edge) covers the configuration bar (296px).
  While the panel is open the bar is `inert`; when it closes the bar is as it was left.
- The bottom bar stays usable to the left of the panel.
- Any open info popover closes when the chat opens, because popovers render in the top layer
  and would otherwise sit above the panel.
- Under 768px: the bottom bar minimizes when the chat sheet opens, and the bar overlay closes.

## 5. What does not change

009's flag and environments, its bundle guarantees, its unprompted motion limits, the chat API
and Turnstile. This feature does not turn the widget on for the public.
