import { STUDIO_EXPERIMENTS, STUDIO_PERIOD } from "@/content/work/hypoth/studio";
import type { WorkEntry } from "@/content/work/types";
import { fill } from "@/i18n/fill";
import { createFormatter } from "@/i18n/format";
import type { LocaleCode } from "@/i18n/locales";
import { getMessages } from "@/i18n/t";
import { petrona as petronaUpright } from "@/lib/petronaUpright";
import { builtEntryByPath, isReleased } from "@/lib/work";
import classNames from "classnames";
import styles from "./LongformPage.module.css";
import { Trail } from "./Trail";
import { workLink } from "./richText";

// An experiment links to its page only once released: nothing links to an unlisted page.
const released = (path: string) => {
  const e = builtEntryByPath(path);
  return e ? isReleased(e) : false;
};

/** The studio's record: the thesis, the experiments, the principles and how it worked. */
export function StudioPage({ entry, locale }: { entry: WorkEntry; locale: LocaleCode }) {
  const { studio: t, labels } = getMessages(locale).workSection;
  const f = createFormatter(locale);
  const period = (p: typeof STUDIO_PERIOD) =>
    fill(labels.period, {
      from: f.monthYear(p.from.year, p.from.month, "long"),
      to: f.monthYear(p.to.year, p.to.month, "long"),
    });
  return (
    <article className={classNames(styles.page, petronaUpright.variable)}>
      <Trail entry={entry} locale={locale} />
      <h1 className={styles.title}>{t.headline}</h1>
      <p className={styles.lede}>{t.intro[0]}</p>
      <p className={styles.lede} data-depth="2">
        {t.intro[1]}
      </p>
      <p className={styles.meta}>{period(STUDIO_PERIOD)}</p>

      <section className={styles.section} id="experiments" aria-labelledby="experiments-heading">
        <h2 id="experiments-heading">{t.experimentsHeading}</h2>
        <ul className={styles.rows}>
          {STUDIO_EXPERIMENTS.map((x) => {
            const e = t.experiments[x.id];
            return (
              <li key={x.id}>
                <h3>
                  {x.path && released(x.path) ? workLink(x.path, { locale }, e.name) : e.name}
                </h3>
                <p>{e.question}</p>
                <p className={styles.meta}>
                  {e.code} · {period(x.period)} · {e.status}
                </p>
                {e.note ? <p data-depth="2">{e.note}</p> : null}
              </li>
            );
          })}
        </ul>
      </section>

      <section
        className={styles.section}
        id="principles"
        aria-labelledby="principles-heading"
        data-depth="2"
      >
        <h2 id="principles-heading">{t.principlesHeading}</h2>
        <ul className={styles.items}>
          {t.principles.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        className={styles.section}
        id="how-it-worked"
        aria-labelledby="how-it-worked-heading"
        data-depth="3"
      >
        <h2 id="how-it-worked-heading">{t.modelHeading}</h2>
        <ul className={styles.items}>
          {t.model.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
