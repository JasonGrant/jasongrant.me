import { HeadComment } from "@/components/chrome/HeadComment";
import { JsonLd } from "@/components/chrome/JsonLd";
import type { LocaleCode } from "@/i18n/locales";
import { dmMono, funnelSans, petrona } from "@/lib/fonts";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import classNames from "classnames";
import { PRE_PAINT } from "./prePaint";

// The one <html> and <body> for both route trees: (en) for English at the root and
// [locale] for the six translations. Each tree's root layout passes its own `lang`, which
// is why there are two root layouts (research R1).
export function RootShell({
  locale,
  className,
  children,
}: Readonly<{ locale: LocaleCode; className?: string; children: React.ReactNode }>) {
  return (
    <html
      lang={locale}
      className={classNames(petrona.variable, funnelSans.variable, dmMono.variable, className)}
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
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string, runs before first paint
          dangerouslySetInnerHTML={{ __html: PRE_PAINT }}
        />
        <HeadComment />
        <JsonLd locale={locale} />
      </head>
      <body>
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
