import { HeadComment } from "@/components/chrome/HeadComment";
import { JsonLd } from "@/components/chrome/JsonLd";
import type { LocaleCode } from "@/i18n/locales";
import { dmMono, funnelSans, petrona } from "@/lib/fonts";
import { petrona as petronaLater } from "@/lib/petronaLater";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import classNames from "classnames";
import { FirstLoadOnly, HtmlCarry } from "./HtmlCarry";
import { PRE_PAINT } from "./prePaint";

// The <html> and <body> for every route tree: (en) for English at the root, [locale] for five
// translations and ko for Korean. Each tree's layout passes its own `lang` (research R1).
export function RootShell({
  locale,
  className,
  children,
}: Readonly<{ locale: LocaleCode; className?: string; children: React.ReactNode }>) {
  return (
    <html
      lang={locale}
      className={classNames(
        petrona.variable,
        petronaLater.variable,
        funnelSans.variable,
        dmMono.variable,
        className,
      )}
      // The presentation deck's Stage component (feature 008) mutates this
      // element's class list and --deck-scale style before hydration, to
      // scale its 16:9 stage with zero layout shift on first paint. That is
      // an intentional, one-level-deep client/server divergence — the
      // sanctioned escape hatch for it, not a bug to chase. Every other
      // route never touches <html> from a script, so this changes nothing
      // for them.
      suppressHydrationWarning
    >
      <head>
        <FirstLoadOnly>
          <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string, runs before first paint
            dangerouslySetInnerHTML={{ __html: PRE_PAINT }}
          />
          <HeadComment />
        </FirstLoadOnly>
        <JsonLd locale={locale} />
      </head>
      <body>
        <HtmlCarry />
        {children}
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
