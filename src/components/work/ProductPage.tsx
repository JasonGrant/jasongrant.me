import { ollloScreens, ollloSlides, ollloVideo } from "@/content/work/hypoth/olllo";
import { wayshellScreens } from "@/content/work/hypoth/wayshell";
import { wrenScreens } from "@/content/work/hypoth/wren";
import type { WorkEntry } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { petrona as petronaUpright } from "@/lib/petronaUpright";
import { childrenOf, entryText, isBuilt } from "@/lib/work";
import classNames from "classnames";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import styles from "./LongformPage.module.css";
import { ScreensNote } from "./ScreensNote";
import { Trail } from "./Trail";
import { Gallery } from "./blocks/Gallery";
import { Video } from "./blocks/Video";
import { WrenPipeline } from "./figures/WrenPipeline";
import { workLink } from "./richText";

interface Props {
  entry: WorkEntry;
  locale: LocaleCode;
}

function Section({
  id,
  heading,
  depth,
  children,
}: { id: string; heading: string; depth?: 2 | 3; children: ReactNode }) {
  return (
    <section
      className={styles.section}
      id={id}
      aria-labelledby={`${id}-heading`}
      data-depth={depth}
    >
      <h2 id={`${id}-heading`}>{heading}</h2>
      {children}
    </section>
  );
}

function Items({ items }: { items: readonly { title: string; body: string }[] }) {
  return (
    <ul className={styles.items}>
      {items.map((d) => (
        <li key={d.title}>
          <h3>{d.title}</h3>
          <p>{d.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** The product's built studies, by title, with each one's line at Read. */
function Studies({ entry, locale }: Props) {
  return (
    <ul className={styles.rows}>
      {childrenOf(entry.id)
        .filter(isBuilt)
        .map((s) => {
          const text = entryText(s.id, locale);
          if (!text) return null;
          return (
            <li key={s.id}>
              <h3>{workLink(s.path, { locale }, text.title)}</h3>
              <p data-depth="2">{text.result}</p>
            </li>
          );
        })}
    </ul>
  );
}

function OllloBody({ entry, locale }: Props) {
  const { olllo: t, labels } = getMessages(locale).workSection;
  return (
    <>
      <Section id="what-it-did" heading={t.didHeading} depth={2}>
        <Items items={t.did} />
      </Section>
      {ollloVideo ? (
        <Section id="video" heading={t.videoHeading} depth={2}>
          <Video video={ollloVideo} title={t.videoTitle} ctx={{ locale, labels, links: {} }} />
        </Section>
      ) : null}
      <Section id="studies" heading={t.studiesHeading}>
        <p data-depth="2">{t.studiesIntro}</p>
        <Studies entry={entry} locale={locale} />
      </Section>
      <Section id="inside-the-app" heading={t.screensHeading} depth={3}>
        <Gallery items={ollloScreens} alts={t.screens} wide />
      </Section>
      <Section id="campaign" heading={t.slidesHeading} depth={3}>
        <p>{t.slidesIntro}</p>
        <Gallery items={ollloSlides} alts={t.slides} />
      </Section>
    </>
  );
}

function WrenBody({ locale }: Props) {
  const { wren: t } = getMessages(locale).workSection;
  return (
    <>
      <Section id="how-it-worked" heading={t.didHeading} depth={2}>
        <Items items={t.did} />
      </Section>
      <Section id="how-an-episode-was-made" heading={t.pipelineHeading} depth={2}>
        <WrenPipeline steps={t.pipeline} />
      </Section>
      <Section id="tones-and-voices" heading={t.tonesHeading} depth={3}>
        <Items items={t.tones} />
        <p className={styles.after}>{t.voices}</p>
      </Section>
      <Section id="the-app" heading={t.screensHeading} depth={3}>
        <Gallery items={wrenScreens} alts={t.screens} />
      </Section>
      <Section id="data" heading={t.dataHeading}>
        <p>{t.data}</p>
      </Section>
    </>
  );
}

function WayshellBody({ locale }: Props) {
  const { wayshell: t } = getMessages(locale).workSection;
  return (
    <>
      <Section id="what-it-did" heading={t.didHeading} depth={2}>
        <Items items={t.did} />
      </Section>
      <Section id="the-app" heading={t.screensHeading} depth={2}>
        <Gallery items={wayshellScreens} alts={t.screens} wide />
      </Section>
    </>
  );
}

const BODIES = { olllo: OllloBody, wren: WrenBody, wayshell: WayshellBody } as const;

/** A closed product's record, result first (contracts/work-content.md). */
export function ProductPage({ entry, locale }: Props) {
  const texts = getMessages(locale).workSection;
  const { labels } = texts;
  if (entry.id !== "olllo" && entry.id !== "wren" && entry.id !== "wayshell") notFound();
  const t = texts[entry.id];
  const Body = BODIES[entry.id];
  const f = createFormatter(locale);
  return (
    <article className={classNames(styles.page, petronaUpright.variable)}>
      <Trail entry={entry} locale={locale} />
      <h1 className={styles.title}>{t.headline}</h1>
      <p className={styles.lede}>{t.intro[0]}</p>
      {t.intro.slice(1).map((p) => (
        <p key={p} className={styles.lede} data-depth="2">
          {p}
        </p>
      ))}
      {entry.period ? (
        <p className={styles.meta}>
          {fill(labels.period, {
            from: f.monthYear(entry.period.from.year, entry.period.from.month, "long"),
            to: f.monthYear(entry.period.to.year, entry.period.to.month, "long"),
          })}
        </p>
      ) : null}
      <ScreensNote entry={entry} locale={locale} />
      <Body entry={entry} locale={locale} />
    </article>
  );
}
