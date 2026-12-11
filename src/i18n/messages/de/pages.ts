import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Prose for the four listed pages and the shared work and writing data.
// Essay titles and product names are not here: they stay in src/content and render with
// lang="en". Strings with <tag>…</tag> markers are rendered by src/i18n/rich.tsx.

export const site = {
  jobTitle: "Director of Product Design",
  bio: "Jason Grant ist Design-Engineering-Leader: ein erfahrener Product-Design-Leader, der Code in Produktion bringt. Er leitet das Product Design bei Hi Marley und hat Hypoth gegründet, ein Studio für KI-Produkte. Zuvor führte er Designteams bei Klaviyo und Vertex Pharmaceuticals und baute dort Designorganisationen von null auf.",
  siteTitle: "jasongrant.me",
  expertise: [
    "Design Engineering",
    "Design-Führung",
    "KI-natives Produktdesign",
    "Designsysteme",
    "Produktdesign",
    "Prompt Engineering",
    "Prototyping",
    "Aufbau von Designteams",
    "Post-Figma-Design",
  ],
} satisfies typeof En.site;

export const meta = {
  home: {
    title: "Jason Grant — Design-Leader, der Code in Produktion bringt",
    description: site.bio,
    ogDescription:
      "Director of Product Design bei Hi Marley. Gründer von Hypoth, einem Studio für KI-Produkte. Schreibt Designing Forward auf Substack.",
    twitterDescription:
      "Director of Product Design bei Hi Marley. Gründer von Hypoth, einem Studio für KI-Produkte.",
  },
  experience: {
    title: "Erfahrung",
    description:
      "Jason Grants beruflicher Werdegang: Hi Marley, Hypoth, Klaviyo, Vertex Pharmaceuticals. Messbare Ergebnisse und Design-Engineering-Praxis als Operator und Gründer.",
    ogTitle: "Erfahrung — jasongrant.me",
    ogDescription: "Chronologischer Werdegang mit messbaren Ergebnissen.",
  },
  writing: {
    title: "Texte",
    description:
      "Notizen zu Design-Führung, KI-nativer Produktarbeit und dem Handwerk nach Figma. Ausgewählte und archivierte Beiträge aus Designing Forward auf Substack.",
    ogTitle: "Texte — jasongrant.me",
    ogDescription: "Ausgewählte und archivierte Beiträge aus Designing Forward auf Substack.",
  },
  colophon: {
    title: "Kolophon",
    description:
      "Schriften, Framework, Hosting und Design-Tokens von jasongrant.me. Von Hand gebaut mit Next.js 15 + React 19 und reinem CSS.",
    ogTitle: "Kolophon — jasongrant.me",
    ogDescription: "Schriften, Framework, Hosting und Design-Tokens.",
  },
} satisfies typeof En.meta;

export const home = {
  headline:
    "Ich bin Design-Leader und <em>bringe Code in Produktion</em><dot>.</dot> Ich leite das Design bei Hi Marley und habe <em>Hypoth</em> gegründet<dot>,</dot> ein Studio für KI-Produkte.",
  context:
    "Ich leite das Product Design bei <marley>Hi Marley</marley>. Dort führe ich das Frontend auf ein Designsystem zusammen, gestalte KI-native Erlebnisse von Anfang bis Ende und liefere gemeinsam mit dem Engineering Code in Produktion. Davor habe ich Designteams bei <klaviyo>Klaviyo</klaviyo> und <vertex>Vertex</vertex> geführt und an beiden Orten Designorganisationen von null aufgebaut. Ich habe <hypoth>Hypoth</hypoth> gegründet, ein kleines Studio für KI-Produkte, in dem wir zuerst die Frage formulieren und dann schmal ausliefern.",
  now: [
    "leite das Design bei <hi-marley>Hi Marley</hi-marley>",
    "baue <wren>Wren</wren> und <olllo>Olllo</olllo> bei Hypoth",
    "schreibe <substack>Designing Forward</substack> auf Substack",
  ],
  updated: (f: Formatter) => `aktualisiert ${f.monthYear(2026, 5).toLowerCase()}`,
  workHeading: "Ausgewählte Arbeiten",
  writingHeading: "Ausgewählte Texte",
  allWriting: "Alle Texte auf Substack",
  currentExperiments: "Aktuelle Experimente",
} satisfies typeof En.home;

// Work entries by id. `sentences` is the home-page description split into sentences, so
// the depth dial can show the first alone. `bullets` are the Experience page.
export const work = {
  entries: {
    "hi-marley": {
      role: "Director of Product Design",
      stage: "Insurtech · Series B",
      sentences: [
        "Verantworte das Design über alle Produktbereiche hinweg, berichte an den CPO.",
        "Ein dreistufiges Fidelity-Modell etabliert — Produktionscode, Figma-Overlays und eine interaktive Prototypen-Website auf Vercel —, gewählt nach Absicht statt nach Gewohnheit.",
        "Vier alte Komponentenbibliotheken zu einem produktiven Designsystem zusammengeführt.",
      ],
      bullets: [
        "Ein dreistufiges Fidelity-Modell etabliert (Produktionscode, Figma-Overlays und eine interaktive Prototypen-Website auf Vercel), gewählt nach Absicht statt nach Gewohnheit. Die Übergaben auf nur einer Detailstufe ersetzt durch ein System, in dem sich jede Stufe ihren Einsatz verdient.",
        "Vier alte Komponentenbibliotheken zu einem produktiven Designsystem zusammengeführt, das jeder Produktbereich nutzt.",
        "Design in den Engineering-Ablauf eingebunden, indem ich Code gemeinsam mit dem Team in Produktion bringe, statt Übergaben zu schreiben.",
      ],
    },
    hypoth: {
      role: "Gründer",
      stage: "",
      sentences: [
        "Ein Studio für KI-Produkte.",
        "Wir beginnen jedes Produkt mit einer Frage, die uns nicht loslässt, und bauen dann ein Experiment, um sie zu prüfen.",
      ],
      bullets: [
        "Ein Studio gegründet, das als Folge hypothesengetriebener Experimente angelegt ist. Das Muster: zuerst die Frage formulieren, schmal ausliefern und in jedem Fall eine Fortsetzungsnotiz oder ein Post-Mortem veröffentlichen.",
        "Derzeit laufen zwei Experimente, in der Beta (Wren) und in der Ideenphase (Olllo); ein drittes (KI-Dialogschnittstelle, H-04) ist zurückgestellt, bis die erste Version der öffentlichen Auftritte des Studios steht.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director of Product Design",
      stage: "Martech · Series D bis IPO",
      sentences: [
        "Nach dem Weggang der VP of Design allein verantwortlich für die Designqualität einer Organisation mit 80 Personen und einer der Hauptfreigeber für PRDs.",
        "Drei Designteams von null aufgebaut (Design Systems, Content Design, Internationalisierung), während die Designorganisation von 12 auf 80 wuchs, darunter das Ascent Design System.",
        (f: Formatter) =>
          `Wachstumsexperimente durchgeführt, darunter ein Test zur Umwandlung von kostenlos zu zahlend, der die 28-Tage-Conversion absolut um ${f.signedPercent(0.007)} steigerte und allgemein ausgerollt wurde.`,
      ],
      bullets: [
        (f: Formatter) =>
          `Nach dem Weggang der VP of Design allein verantwortlich für die Designqualität der ${f.number(80)}-köpfigen Designorganisation: einziger Freigeber bei mehr als ${f.number(160)} Design-Reviews in allen Produktbereichen, einschließlich Ventures und KI.`,
        (f: Formatter) =>
          `Drei Designteams von null aufgebaut (Design Systems, Content Design, Internationalisierung) und die Gruppe auf ${f.number(16)} Individual Contributors und ${f.number(2)} Manager erweitert, während die Designorganisation von ${f.number(12)} auf ${f.number(80)} wuchs.`,
        (f: Formatter) =>
          `Gründender PM, Designer und Systemarchitekt des Ascent Design Systems: rund ${f.number(1000)} Design-Tokens, mehr als ${f.number(50)} neue Komponenten und ${f.number(2203)} von ca. ${f.number(2700)} alten Formularkomponenten ersetzt.`,
        (f: Formatter) =>
          `Die Designstrategie der unternehmensweiten Internationalisierungsinitiative geleitet: Französisch ging im ${f.quarter(2, 2024)} als erste nicht-englische Sprache der Plattform live, bis ${f.quarter(3, 2024)} folgten fünf weitere Sprachen.`,
        (f: Formatter) =>
          `Wachstumsexperimente durchgeführt, darunter ein Test zur Umwandlung von kostenlos zu zahlend, der die 28-Tage-Conversion absolut um ${f.signedPercent(0.007)} steigerte und allgemein ausgerollt wurde.`,
      ],
    },
    vertex: {
      role: "Head of Design",
      stage: "Pharma · Börsennotiert",
      sentences: [
        "Das Experience-Design-Team von null aufgebaut und geleitet.",
        "Das Designsystem geschaffen.",
        "Mit der C-Ebene zur Plattformkonsolidierung in Biologie, Chemie, Klinik und Wissensmanagement der Geschäftsführung abgestimmt.",
      ],
      bullets: [
        "Das Experience-Design-Team von null aufgebaut und geleitet, in einem Biotech-Unternehmen der Fortune 500.",
        "Das erste Designsystem des Unternehmens geschaffen und dabei Werkzeuge aus Biologie, Chemie, Klinik und Wissensmanagement der Geschäftsführung zusammengeführt.",
        "Berichtete an die C-Ebene und arbeitete mit ihr an der Strategie zur Plattformkonsolidierung.",
      ],
    },
  },
  present: "heute",
  links: { ascent: "Ascent Design System" },
  experiments: {
    wren: {
      stage: "in der Beta",
      description:
        "Artikel, die Sie speichern, werden zu einem kurzen, privaten Podcast, den Sie überall hören können.",
    },
    olllo: {
      stage: "",
      description: "Ein Karriere-Tracker für die Menschen, die die Arbeit machen.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  // Blurbs by the slug at the end of each post's address.
  blurbs: {
    "your-org-chart-decides-your-speed":
      "Struktur schlägt Willenskraft. Wie die Teamtopologie das Tempo begrenzt, mit dem Design liefern kann.",
    "execution-collapsed-direction-didnt":
      "KI übernimmt die Produktionsschicht der Designarbeit. Was bleibt und warum es wichtiger ist denn je.",
    "post-figma-design-real-ui-real-data":
      "Was es bedeutet, wenn das Designwerkzeug kein vom Produkt getrennter Ort mehr ist.",
    "design-isnt-dead-it-just-needs-to":
      "Warum sich Produktdesign in einen Handwerks- und einen Führungspfad aufteilen sollte — und warum beide senior besetzt sein müssen.",
    "why-every-company-needs-a-ux-engineer":
      "Die Hybridrolle, die das Übergabeproblem löst: was sie ist, was nicht und wen man einstellt.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Erfahrung",
  lede: "Führung im Design Engineering, über eine Laufbahn als Operator und Gründer. Ergebnisse sind beziffert, wo es möglich ist.",
  currentExperiments: "Aktuelle Experimente:",
  forRecruiters: "Für Recruiter",
  resume: "↓ Lebenslauf (PDF)",
} satisfies typeof En.experience;

export const writingPage = {
  title: "Texte",
  lede: "Notizen zu Design-Führung, KI-nativer Produktarbeit und dem Handwerk nach Figma. Veröffentlicht in <substack>Designing Forward</substack>.",
  selected: "Auswahl",
  allPosts: "Alle Beiträge",
  subscribeVia: "Abonnieren über",
  rss: "RSS →",
} satisfies typeof En.writingPage;

export const colophon = {
  title: "Kolophon",
  p1: "Diese Website ist von Hand gebaut mit Next.js 15 (App Router) und React 19, mit einfachen CSS-Modulen und CSS Custom Properties. Keine Designsystem-Bibliothek, kein CSS-in-JS, kein Build-Schritt außer Next.js selbst. Gehostet auf <vercel>Vercel</vercel>.",
  p2: "Drei Schriften, über <code>next/font/google</code> ausgeliefert, nur mit lateinischem Zeichensatz. <petrona>Petrona</petrona> setzt die kursive Auszeichnung, Fließtext und Oberfläche nutzen <funnel>Funnel Sans</funnel>, Metadaten und kleine Beschriftungen <dmmono>DM Mono</dmmono>.",
  p3: "Quellcode auf <github>GitHub</github>. Auf jeder Seite zeigt „Quelltext anzeigen“ den Build-Hinweis am Anfang von <codehead>head</codehead>.",
  framework: "Framework",
  frameworkValue: "Next.js 15 · React 19 · TypeScript 5.8",
  hosting: "Hosting",
  hostingValue: "Vercel · Analytics + Speed Insights (nicht blockierend)",
  styling: "Styling",
  stylingValue: "CSS Modules · Tokens als Custom Properties · kein Präprozessor",
  type: "Schrift",
  typeValue: "Petrona · Funnel Sans · DM Mono",
  colors: "Farben",
  gates: "Qualitätsprüfungen",
  lighthouseDesktop: "lighthouse · desktop",
  lighthouseMobile: "lighthouse · mobil",
  wcag: "wcag 2.1 aa",
  perf: "perf",
  a11y: "a11y",
  bp: "bp",
  seo: "seo",
  zeroViolations: "0 axe-core-Verstöße",
  gateNote:
    "Zuletzt geprüft am 12.05.2026. Kategorien unter 95 oder ein schwerer axe-Verstoß blockieren den Merge — siehe <workflow>.github/workflows/quality.yml</workflow>.",
  reveal: "Einblenden",
  revealValue: "IntersectionObserver, per JS aktiviert (Besucher ohne JS sehen die Inhalte sofort)",
  domain: "Domain & TLS",
  domainValue:
    "jasongrant.me · DNS über <cloudflare>Cloudflare</cloudflare> · TLS über <vercel>Vercel</vercel> (Let’s Encrypt)",
  newsletter: "Newsletter",
  newsletterValue: "<substack>Designing Forward</substack> auf Substack",
  p4: "Koreanische Seiten verwenden zusätzlich <petrona2>Noto Serif KR</petrona2> und <funnel2>Noto Sans KR</funnel2>, nur dort geladen.",
  bar: "Konfigurationsleiste",
  barValue:
    "Detailgrad, Design, Sprache, Barrierefreiheit, Inspektor, Prüfungen und Ask Jason, auf jeder Seite",
  themes: "Designs",
  themesValue: "Dunkel, hell und hoher Kontrast, jeweils gegen WCAG 2.1 AA geprüft",
  languages: "Sprachen",
  languagesValue:
    "Englisch, Französisch, Deutsch, Spanisch, Portugiesisch, Italienisch und Koreanisch. Alle außer Englisch sind maschinell übersetzt und so gekennzeichnet.",
  repo: "Repository",
} satisfies typeof En.colophon;
