import type { Formatter } from "../../format";
import type * as En from "../en/pages";

// Prose for the four listed pages and the shared work and writing data.
// Essay titles and product names are not here: they stay in src/content and render with
// lang="en". Strings with <tag>…</tag> markers are rendered by src/i18n/rich.tsx.

export const site = {
  jobTitle: "Director, Product Design & Operations",
  bio: "Jason Grant ist Design-Engineering-Leader: ein erfahrener Product-Design-Leader, der Code in Produktion bringt. Er leitet das Product Design bei Hi Marley und hat Hypoth gegründet, ein Studio, in dem er zwei KI-Produkte gebaut hat. Zuvor führte er Designteams bei Klaviyo und Vertex Pharmaceuticals und baute dort Designteams von null auf.",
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
      "Director, Product Design & Operations bei Hi Marley. Gründer von Hypoth, einem Studio, in dem er zwei KI-Produkte gebaut hat. Schreibt Designing Forward auf Substack.",
    twitterDescription:
      "Director, Product Design & Operations bei Hi Marley. Gründer von Hypoth, einem Studio, in dem er zwei KI-Produkte gebaut hat.",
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
      "Schriften, Framework, Hosting und Design-Tokens von jasongrant.me. Gestaltet von Jason Grant und gebaut mit Claude Code, in Next.js 15 und React 19 mit reinem CSS.",
    ogTitle: "Kolophon — jasongrant.me",
    ogDescription: "Schriften, Framework, Hosting und Design-Tokens.",
  },
} satisfies typeof En.meta;

export const home = {
  // [Skim, + Read, + Everything]
  headline: [
    "Ich bin Design-Leader und <em>bringe Code in Produktion</em><dot>.</dot>",
    "Ich leite das Design bei Hi Marley und habe <em>Hypoth</em> gegründet<dot>,</dot> wo ich zwei KI-Produkte gebaut habe.",
    "Ich habe in drei Unternehmen Designteams aufgebaut und mache die Arbeit weiterhin selbst.",
  ],
  context: [
    "Ich gebe die Richtung vor, führe das Team und baue das Produkt gemeinsam mit dem Engineering.",
    "Bei <marley>Hi Marley</marley> baue ich eine Plattform für die Schadenbearbeitung in der Versicherung in Etappen neu auf und gestalte, wie Sachbearbeiter mit KI-Agenten arbeiten. Davor habe ich Designteams bei <klaviyo>Klaviyo</klaviyo> geführt, wo die Designorganisation von 12 auf 80 wuchs, und bei <vertex>Vertex</vertex>, wo ich als erste Person für UX eingestellt wurde.",
    "Ich führe seit 2015 Designer, mit bis zu 15 direkt unterstellten Personen. Von 2025 bis 2026 leitete ich <hypoth>Hypoth</hypoth>, wo ich zuerst die Frage formulierte und schmal auslieferte. Ich habe zwei KI-Produkte bis zur Beta gebracht, beide eingestellt und veröffentlicht, was das erste mich gelehrt hat.",
  ],
  now: [
    "leite das Design bei <hi-marley>Hi Marley</hi-marley>",
    "schreibe <substack>Designing Forward</substack> auf Substack",
    "habe <hypoth>Hypoth</hypoth> geschlossen; die Fallstudien zu <olllo>Olllo</olllo> stehen jetzt hier",
    "bereite eine neue Anwendungs-Shell für alle Versicherer im Januar 2027 vor",
  ],
  updated: (f: Formatter) => `Aktualisiert ${f.monthYear(2026, 12)}`,
  workHeading: "Ausgewählte Arbeiten",
  writingHeading: "Ausgewählte Texte",
  allWriting: "Alle Texte auf Substack",
  currentExperiments: "Experimente",
} satisfies typeof En.home;

// Work entries by id. `skim` and `read` are the description at those depths on both pages.
// `results` come strongest first.
export const work = {
  entries: {
    "hi-marley": {
      role: "Director, Product Design & Operations",
      stage: "Insurtech · Series B",
      skim: "Leite Product Design und Operations, berichte an den CPO und bleibe der ranghöchste Designer, der selbst am Produkt arbeitet.",
      read: (f: Formatter) =>
        `Die Plattform nutzen 13 der 30 größten Schaden- und Unfallversicherer und etwa ${f.number(30000)} Sachbearbeiter und weitere Mitarbeitende der Versicherer. Ich habe die Designagenda aus einem Audit im ersten Monat abgeleitet und das Produkt dann in Etappen neu aufgebaut, von den Einstellungen bis zur Anwendungs-Shell.`,
      results: [
        (f: Formatter) =>
          `Die Anwendungs-Shell neu gestaltet, damit eine Plattform KI-Agenten, Workflows und Partner aufnehmen kann. Die Navigation sinkt von ${f.percent(0.1)} der Seite auf ${f.percent(0.025, 1)}, wenn sie eingeklappt ist. Die Shell geht im Januar 2027 an alle Versicherer, mit einem Schalter, den jeder Versicherer wieder zurückstellen kann.`,
        "In ersten Entwürfen gestaltet, wie Sachbearbeiter mit KI-Agenten arbeiten: einen Agenten aus dem Thread des Falls starten, ihn mit einer Schaltfläche unterbrechen und Hinweise auf die Fälle bekommen, die eine Person brauchen.",
        "Die Ablösung von zwei alten Komponentenbibliotheken durch ein Designsystem geleitet und einen Großteil des Codes selbst geschrieben. Der Umzug des Posteingangs verringerte den Download beim Start der App um ein Viertel.",
        "Die Einstellungen neu gebaut, mit Deep Links, Suche und wiederverwendbaren Seitenkomponenten, und einen erheblichen Teil davon selbst gebaut. Sie erreichten im November 2025 alle Kunden. Ein Jahr später hatten andere Engineers zwei Drittel ihrer Seiten auf demselben Framework gebaut.",
        "Das Design von statischen Mockups auf einen Code-Prototyp umgestellt: in Figma erkunden, im Prototyp entscheiden, bewährte Muster im Produktionscode fertigstellen.",
        "Den Visionsprototyp für das Kundenforum 2025 gebaut, in mehr als 12 Vertriebspräsentationen wiederverwendet; er trug zu drei Neukunden bei.",
        "Verantworte eines der Produkt-OKRs des Unternehmens: wie gut Teamleitungen in der Schadenbearbeitung ihre Arbeit im Produkt erledigen können.",
        "Das Designteam von zwei auf drei Personen erweitert, mit einer Karriereleiter für Design Technologists in fünf Stufen.",
      ],
    },
    hypoth: {
      role: "Gründer",
      stage: "",
      skim: "Ein Studio für KI-Produkte, 2025 bis 2026.",
      read: "Jedes begann mit einer Frage, die mich nicht losließ und die ich vor dem ersten Code aufschrieb, und wurde dann schmal ausgeliefert, um sie zu prüfen.",
      results: [
        "Jedes Produkt wurde zuerst spezifiziert, dann mit KI gebaut und gegen die Spezifikation geprüft.",
        "Die Skripte von Wren stammten aus einer Pipeline von KI-Agenten, und ein von mir gebauter Benchmark bewertete sie nach Ton, Quellentreue und Floskeln.",
        "Im März 2026 beschlossen, Olllo zu beenden, es im Mai eingestellt und veröffentlicht, warum: Menschen beschrieben das Problem klar und kamen dann nicht, um die Arbeit zu tun.",
        "Wren im Dezember 2026 eingestellt, weil die Rechnung nicht aufging, die Dienste abgeschaltet und die Daten gelöscht.",
        "Ein drittes Produkt, eine Mac-App rund um das Terminal, bis zum Prototyp gebaut und aufgehört, als Claude Code es überflüssig machte.",
      ],
    },
    klaviyo: {
      role: "Senior Manager → Director of Product Design",
      stage: "Martech · Series D bis IPO",
      skim: (f: Formatter) =>
        `Drei Designteams von null aufgebaut, dann die Verantwortung für die Designqualität einer ${f.number(80)}-köpfigen Designorganisation getragen.`,
      read: (f: Formatter) =>
        `${f.number(16)} Designer und ${f.number(2)} Manager für Design Systems, Content Design und Internationalisierung eingestellt, während die Organisation von ${f.number(12)} auf ${f.number(80)} wuchs. In der zweiten Jahreshälfte ${f.number(2024, { useGrouping: false })} habe ich bei mehr als ${f.number(160)} Design-Reviews die endgültige Entscheidung getroffen.`,
      results: [
        (f: Formatter) =>
          `Gründender PM, Designer und Architekt des Ascent Design Systems: rund ${f.number(1000)} Tokens, mehr als ${f.number(50)} neue Komponenten und ${f.percent(0.81)} von ca. ${f.number(2700)} alten Formularkomponenten ersetzt.`,
        (f: Formatter) =>
          `Die Designstrategie für die Internationalisierung als einer von drei Verantwortlichen geleitet. Französisch ging im ${f.quarter(2, 2024)} live, und Frankreich wurde das Land mit dem schnellsten Neugeschäftswachstum, mit einem Plus von mehr als ${f.percent(0.65)} in einem Quartal. Fünf weitere Sprachen folgten im ${f.monthYear(2024, 10, "long")}.`,
        (f: Formatter) =>
          `Als PM und Designer der Experimente zur Umwandlung von kostenlos zu zahlend die ${f.number(7)}-Tage-Conversion neuer Konten mit einer Variante um ${f.percent(0.14)} gesteigert und eine andere nach zwei Wochen gestoppt, als die Aktivierung sank.`,
        (f: Formatter) =>
          `Der Engagement-Wert meiner Organisation stieg von ${f.percent(0.83)} im Jahr ${f.number(2023, { useGrouping: false })} auf ${f.percent(0.92)} im Herbst ${f.number(2024, { useGrouping: false })}, ${f.number(22)} Punkte über dem Unternehmensdurchschnitt. Fünf oder sechs Personen beantworteten jede Frage.`,
        (f: Formatter) =>
          `Die Karriereleiter neu geschrieben, ${f.number(22)} Fähigkeiten in fünf Stufen, samt den Beförderungsrichtlinien, nach denen das Design-Leadership-Team kalibrierte.`,
        "Die Dokumentationsseite von Ascent selbst gebaut: eine erste Version in einer Woche, die vollständige Seite in zwei.",
      ],
    },
    vertex: {
      role: "Associate Director, UI/UX",
      stage: "Pharma · Börsennotiert",
      skim: "Erste UX-Einstellung. Das Experience-Design-Team von null aufgebaut.",
      read: "VIA gegründet, ein Designsystem auf Web Components, sodass eine Quelle sowohl Angular- als auch Vue-Apps bediente. Mit der IT und der Forschungsleitung Werkzeuge in Biologie, Chemie und Klinik zusammengeführt.",
      results: [
        (f: Formatter) =>
          `Design als internen Dienst geführt: ${f.number(38)} Services in sechs Kategorien, ein Standard für Usability-Tests und bis Anfang 2021 mehr als ${f.number(100)} Projekte.`,
        "Die Forschung hinter einer neuen Hochdurchsatz-Screening-Plattform geleitet, darunter eine Woche Begleitung von Wissenschaftlern im Labor, und danach die App gestaltet.",
        "Ein Forum für menschzentriertes Design geleitet, offen für alle Mitarbeitenden.",
      ],
    },
  },
  present: "heute",
  experiments: {
    wren: {
      stage: "eingestellt",
      description: "Machte aus gespeicherten Artikeln vertonte Folgen.",
    },
    olllo: {
      stage: "eingestellt",
      description: "Eine wöchentliche Karriere-Reflexion. Das Post-Mortem ist öffentlich.",
    },
  },
} satisfies typeof En.work;

export const writing = {
  // One line per post, by the slug at the end of its address.
  blurbs: {
    "everyone-got-faster-nothing-shipped":
      "KI hat vervielfacht, was jede Rolle hervorbringt. Ohne gemeinsamen Kontext erreicht davon nichts schneller die Kunden.",
    "scrappy-is-no-longer-faster-its-just":
      "KI hat die Ausrede genommen, Abkürzungen zu nehmen. Die Disziplin liefert sie nicht mit.",
    "i-shipped-a-real-problem-and-nobody":
      "Was die Beta von Olllo mich gelehrt hat: Menschen können ein Problem klar beschreiben und trotzdem nicht erscheinen, um es zu lösen.",
    "your-org-chart-decides-your-speed":
      "Struktur schlägt Willenskraft. Wie die Teamtopologie das Tempo begrenzt, mit dem Design liefern kann.",
    "execution-collapsed-direction-didnt":
      "KI übernimmt die Produktionsschicht der Designarbeit. Was bleibt und warum es wichtiger ist denn je.",
    "experience-strategy":
      "KI macht Features leicht kopierbar. Die Erfahrung drumherum können Wettbewerber nicht kopieren.",
    "we-dont-manage-people-we-enable-them":
      "Menschen befähigen, Prozesse steuern, Systeme gestalten. Und die Argumente dagegen.",
    "taming-complexity-in-your-app":
      "Warum man die Grundlagen einer App in Ordnung bringt, bevor man mehr hinzufügt, und wo man anfängt.",
    "post-figma-design-real-ui-real-data":
      "Was es bedeutet, wenn das Designwerkzeug kein vom Produkt getrennter Ort mehr ist.",
    "design-isnt-dead-it-just-needs-to":
      "Das Plädoyer, Design in zwei eingebettete Rollen aufzuteilen, eine im Produkt und eine im Engineering.",
    "breaking-free-from-micromanagement":
      "Mikromanagement ist oft fehlendes Vertrauen. Wie Designer es sich verdienen, indem sie nach oben kommunizieren.",
    "case-study-contrast-checker":
      "Wie ein Werkzeug entstand, das Farbkontraste sowohl nach WCAG als auch nach dem neueren APCA-Verfahren prüft.",
    "why-every-company-needs-a-ux-engineer":
      "Die Hybridrolle, die das Übergabeproblem löst: was sie ist, was nicht und wen man einstellt.",
    "innovating-beyond-user-data-and-feedback":
      "Wann man dem folgt, was Nutzer verlangen, und wann man einem Bild davon vertraut, wohin das Produkt gehen sollte.",
    "mastering-the-art-of-balancing-paradoxes":
      "Sechs Paare gegensätzlicher Kräfte, die Führungskräfte im Hyperwachstum gleichzeitig aushalten müssen.",
    "clarity-of-thought-and-clarity-of":
      "Wissen, warum und was, dann wie und wann. Gute Strategie braucht beides.",
    "building-future-proof-component-libraries":
      "Web Components oder die eigenen Mittel des Frameworks? Die Abwägungen beider und wofür ich mich entscheiden würde.",
    "unlocking-the-secret-to-becoming":
      "Warum das Erlernen der Fähigkeit neben der eigenen, etwa Frontend-Code für Designer, die Karriere schneller voranbringt.",
    "the-silent-saboteur-how-avoiding":
      "Was mit einem Team passiert, wenn Designmanager kritisches Feedback abschieben, das sie selbst geben müssten.",
    "your-velocity-is-droppingheres-why":
      "Wie Design- und technische Schulden ein Startup ausbremsen und wie man sie abträgt, ohne anzuhalten.",
  } as Record<string, string>,
} satisfies typeof En.writing;

export const experience = {
  title: "Erfahrung",
  lede: "Führung im Design Engineering, über eine Laufbahn als Operator und Gründer. Ergebnisse sind beziffert, wo es möglich ist.",
  currentExperiments: "Experimente:",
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
  p1: "Ich habe diese Website gestaltet und baue sie mit Claude Code. Sie läuft auf Next.js 15 (App Router) und React 19, mit einfachen CSS-Modulen und CSS Custom Properties. Keine Designsystem-Bibliothek, kein CSS-in-JS, kein Build-Schritt außer Next.js selbst. Gehostet auf <vercel>Vercel</vercel>.",
  p2: "Drei Schriften, über <code>next/font/local</code> ausgeliefert, nur mit lateinischem Zeichensatz. <petrona>Petrona</petrona> setzt die kursive Auszeichnung, Fließtext und Oberfläche nutzen <funnel>Funnel Sans</funnel>, Metadaten und kleine Beschriftungen <dmmono>DM Mono</dmmono>.",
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
