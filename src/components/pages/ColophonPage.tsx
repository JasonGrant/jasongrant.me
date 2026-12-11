import { site } from "@/content/site";
import type { LocaleCode } from "@/i18n/locales";
import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/t";
import styles from "./ColophonPage.module.css";

const ext = (href: string) => (c: React.ReactNode) => (
  <a href={href} target="_blank" rel="noreferrer">
    {c}
  </a>
);

export function ColophonPage({ locale }: { locale: LocaleCode }) {
  const m = getMessages(locale).colophon;
  const map = {
    vercel: ext("https://vercel.com"),
    petrona: ext("https://fonts.google.com/specimen/Petrona"),
    funnel: ext("https://fonts.google.com/specimen/Funnel+Sans"),
    dmmono: ext("https://fonts.google.com/specimen/DM+Mono"),
    github: ext(site.github),
    code: (c: React.ReactNode) => <code className={styles.spec}>{c}</code>,
    codehead: (c: React.ReactNode) => <code className={styles.spec}>&lt;{c}&gt;</code>,
    workflow: ext(`${site.github}/blob/main/.github/workflows/quality.yml`),
    petrona2: ext("https://fonts.google.com/noto/specimen/Noto+Serif+KR"),
    funnel2: ext("https://fonts.google.com/noto/specimen/Noto+Sans+KR"),
    cloudflare: ext("https://www.cloudflare.com/"),
    substack: ext(site.socials.substack),
  };
  const score = (label: string, n: number) => (
    <span>
      {label} {n}
    </span>
  );
  return (
    <>
      <h1 className={styles.h1}>{m.title}</h1>
      <div className={styles.body} data-depth="2">
        <p>{rich(m.p1, map)}</p>
        <p>{rich(m.p2, map)}</p>
        <p>{rich(m.p3, map)}</p>
        <p>{rich(m.p4, map)}</p>
      </div>
      <dl className={styles.dl}>
        <dt>{m.framework}</dt>
        <dd>{m.frameworkValue}</dd>
        <dt>{m.hosting}</dt>
        <dd>{m.hostingValue}</dd>
        <dt>{m.styling}</dt>
        <dd>{m.stylingValue}</dd>
        <dt>{m.type}</dt>
        <dd>{m.typeValue}</dd>
        <dt>{m.bar}</dt>
        <dd>{m.barValue}</dd>
        <dt>{m.themes}</dt>
        <dd>{m.themesValue}</dd>
        <dt>{m.languages}</dt>
        <dd>{m.languagesValue}</dd>
        <dt>{m.colors}</dt>
        <dd>
          <div className={styles.swatchRow}>
            {[
              ["--bg", "var(--bg)"],
              ["--ink", "var(--ink)"],
              ["--accent", "var(--accent)"],
            ].map(([name, v]) => (
              <span key={name} className={styles.swatchItem}>
                <span className={styles.swatch} style={{ background: v }} aria-hidden="true" />
                <span className={styles.mono}>{name}</span>
              </span>
            ))}
          </div>
        </dd>
        <dt>{m.gates}</dt>
        <dd>
          <div className={styles.gates}>
            <div className={styles.gateRow}>
              <span className={styles.mono}>{m.lighthouseDesktop}</span>
              <span className={styles.scores}>
                {score(m.perf, 100)}
                {score(m.a11y, 100)}
                {score(m.bp, 100)}
                {score(m.seo, 100)}
              </span>
            </div>
            <div className={styles.gateRow}>
              <span className={styles.mono}>{m.lighthouseMobile}</span>
              <span className={styles.scores}>
                {score(m.perf, 98)}
                {score(m.a11y, 100)}
                {score(m.bp, 100)}
                {score(m.seo, 100)}
              </span>
            </div>
            <div className={styles.gateRow}>
              <span className={styles.mono}>{m.wcag}</span>
              <span className={styles.scores}>
                <span>{m.zeroViolations}</span>
              </span>
            </div>
          </div>
          <p className={styles.gateNote}>{rich(m.gateNote, map)}</p>
        </dd>
        <dt>{m.reveal}</dt>
        <dd>{m.revealValue}</dd>
        <dt>{m.domain}</dt>
        <dd>{rich(m.domainValue, map)}</dd>
        <dt>{m.newsletter}</dt>
        <dd>{rich(m.newsletterValue, map)}</dd>
        <dt>{m.repo}</dt>
        <dd>
          <a href={site.github} target="_blank" rel="noreferrer">
            {site.github.replace("https://", "")}
          </a>
        </dd>
      </dl>
    </>
  );
}
