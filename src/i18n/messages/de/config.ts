import type * as En from "../en/config";

// The configuration bar, the bottom bar and their panels. Client-safe: strings only, with
// {name} placeholders. Kept compact for the 296px panel.
export const config = {
  title: "Einstellen",
  intro:
    "Jedes Bedienelement hier ist Arbeit, die ich gemacht habe. Drücken Sie i, um zu sehen, wo.",
  hide: "Ausblenden",
  show: "Einstellungsleiste zeigen",
  configure: "Einstellen",
  close: "Schließen",
  off: "Aus",
  on: "An",
  rows: {
    depth: "Tiefe",
    theme: "Design",
    language: "Sprache",
    accessibility: "Barrierefreiheit",
    inspect: "Inspektor",
    gates: "Prüfungen",
    ask: "Jason fragen",
  },
  info: {
    label: "Wo ich das eingesetzt habe: {row}",
    public: "öffentlich",
    unlisted: "heute nicht gelistet",
    moves: "zieht mit hypoth.ai um",
    whereLabel: "Wo ich es eingesetzt habe",
    moreLabel: "Mehr lesen",
    gapLabel: "Lücke:",
  },
  depth: {
    stops: ["Überfliegen", "Lesen", "Alles"],
    hints: [
      "Überschrift und wichtigste Ergebnisse",
      "Genug, um zu wissen, ob wir reden sollten",
      "Jedes Detail, für den genauen Blick",
    ],
    readout: "{words} Wörter · {time}",
  },
  theme: { dark: "Dunkel", light: "Hell", contrast: "Hoher Kontrast" },
  popovers: {
    depth: {
      heading: "Eine Geschichte in der Länge erzählen, die der Leser hat.",
      where:
        "Diese Website. Jede Seite beginnt mit dem Ergebnis und lässt Sie eine Ebene tiefer gehen.",
      gap: "der Raum, in dem Sie das für Führungskräfte getan haben",
      more: [{ kind: "unlisted", label: "Internationalisierung bei Klaviyo" }],
    },
    theme: {
      heading: "Token-Architektur: eine einzige Quelle der Wahrheit, viele Oberflächen.",
      where:
        "Klaviyo: Ascent, rund 1.000 Design-Tokens. Hypoth: ein Design System für Web und Native.",
      more: [
        {
          kind: "link",
          label: "Design System für Web und Native",
          href: "https://hypoth.ai/",
          moves: true,
        },
        {
          kind: "link",
          label: "Ascent Design System",
          href: "https://www.ascentdesignsystem.com/",
        },
      ],
    },
    language: {
      heading:
        "Ein Produkt so gestalten, dass es in jeder Sprache funktioniert, in der es erscheint.",
      where:
        "Klaviyo. Als einer von drei Verantwortlichen habe ich die Design-Strategie für den Launch geleitet, der das Produkt in unter einem Jahr von nur Englisch auf sieben Sprachen brachte, und das Design-Team für Internationalisierung von null aufgebaut. Die Liste hier sind diese sieben.",
      more: [{ kind: "unlisted", label: "Internationalisierung bei Klaviyo" }],
    },
    accessibility: {
      heading: "Gestalten für Menschen, die anders lesen, sehen und navigieren.",
      where: "Diese Website. Ein Release erscheint nur, wenn axe keine Verstöße meldet.",
      gap: "die Produktarbeit, in der Sie die Barrierefreiheit geleitet haben",
      more: [
        {
          kind: "link",
          label: "Fallstudie: Contrast Checker",
          href: "https://mrjasongrant.substack.com/p/case-study-contrast-checker",
        },
      ],
    },
    inspect: {
      heading: "Design Systems: Komponenten, Tokens und die Regeln dazwischen.",
      where:
        "Klaviyo: Gründungs-PM, Designer und Systemarchitekt für das Ascent Design System, rund 1.000 Tokens und über 50 neue Komponenten. Hi Marley: zwei alte Komponentenbibliotheken auf ein Designsystem abgelöst.",
      more: [
        {
          kind: "link",
          label: "Ascent Design System",
          href: "https://www.ascentdesignsystem.com/",
        },
        { kind: "unlisted", label: "App-Shell-Evolution" },
      ],
    },
    gates: {
      heading: "Technische Qualität als Release-Regel durchsetzen.",
      where:
        "Diese Website. Ein Release muss Lighthouse 95+, axe ohne Verstöße und null Layoutverschiebung bestehen.",
      more: [
        { kind: "link", label: "Kolophon", href: "/colophon", local: true },
        {
          kind: "link",
          label: "Architektur und Technologie",
          href: "https://hypoth.ai/",
          moves: true,
        },
      ],
    },
    ask: {
      heading: "Eine KI-Oberfläche bauen und steuern, was sie sagen wird.",
      where: "Hypoth. Ich habe zwei KI-Produkte allein gebaut und beide bis zur Beta gebracht.",
      more: [
        {
          kind: "link",
          label: "Handwerk bei KI-Produkten",
          href: "https://hypoth.ai/",
          moves: true,
        },
      ],
    },
  },
  dock: {
    tablist: "Offene Werkzeuge",
    minimize: "Verkleinern",
    expand: "Erweitern",
    closeTab: "{name} schließen",
  },
  language: {
    tab: "Sprache",
    control: "Sprache",
    columns: {
      language: "Sprache",
      number: "Zahl",
      percent: "Prozent",
      plural: "Plural",
      date: "Datum",
      range: "Bereich",
      list: "Liste",
      compact: "Kompakt",
      currency: "Währung",
    },
    pluralSample: "{n} Elemente",
    pluralOne: "{n} Element",
    pluralOther: "{n} Elemente",
    listSample: ["Design", "Code", "Schreiben"],
  },
  a11y: {
    tab: "Barrierefreiheit",
    simulation: "Simulation",
    whatIDid: "Was ich getan habe",
    modes: {
      cvd: "Farbsehen",
      zoom: "200 % Zoom",
      contrast: "Mehr Kontrast",
      kbd: "Tastatur",
      sr: "Screenreader",
    },
    cvd: {
      protan: "Protanopie",
      deutan: "Deuteranopie",
      tritan: "Tritanopie",
      mono: "Achromatopsie",
      label: "Art des Farbsehens",
    },
    narration: {
      cvd: "So sieht die Seite mit den gewählten Farben aus. So erkennen Sie, welche Hinweise noch funktionieren.",
      zoom: "Die Seitenspalte in doppelter Größe, so wie sie lesen würde, wer zoomt.",
      contrast:
        "Die Seite im Design mit hohem Kontrast, so wie sie sieht, wer stärkere Abgrenzung braucht.",
      kbd: "Die Reihenfolge, in der die Tastatur durch die Seite springt, nummeriert. Nichts hier braucht eine Maus.",
      sr: "Die Seite, wie ein Screenreader sie vorliest: Landmarks, Überschriften, Listen und Links, Stopp für Stopp.",
    },
    did: {
      cvd: "Keine Bedeutung hängt allein an der Farbe: Jeder Status sagt in Worten, was er ist.",
      zoom: "Das Layout fällt auf eine Spalte zusammen, nichts wird abgeschnitten oder überlappt.",
      contrast:
        "Jedes Textpaar liegt in allen drei Designs über 4,5:1, das Design mit hohem Kontrast über 15:1.",
      kbd: "Jedes Bedienelement ist in sinnvoller Reihenfolge erreichbar, mit sichtbarem Fokusring.",
      sr: "Landmarks, Überschriften und Linknamen sind echte Elemente, die Seite liest sich also der Reihe nach.",
    },
    previous: "Zurück",
    next: "Weiter",
    stopOf: "Stopp {n} von {total}",
    caption: "Bildunterschrift",
    nextHeading: "Nächste Überschrift",
    nextLink: "Nächster Link",
    speak: "Vorlesen",
    noStops: "Auf dieser Seite gibt es nichts zu lesen.",
    focusStop: "Fokus {n}",
    roles: {
      banner: "Banner",
      navigation: "Navigation",
      main: "Hauptinhalt",
      contentinfo: "Fußbereich",
      heading: "Überschrift Ebene {n}",
      list: "Liste, {n} Einträge",
      link: "Link",
      button: "Schaltfläche",
      text: "Text",
    },
  },
  inspect: {
    tab: "Inspektor",
    empty: "Wählen Sie eine Komponente auf der Seite, um zu sehen, woraus sie besteht.",
    file: "Datei",
    props: "Props",
    size: "Größe",
    type: "Schrift",
    color: "Farbe",
    spacing: "Abstand",
    grid: "Raster zeigen",
    none: "keine",
    tagFor: "{name} untersuchen",
  },
  gates: {
    tab: "Prüfungen",
    live: "Checks auf dieser Seite",
    run: "Prüfungen starten",
    running: "Prüfe {n} von {total}",
    idle: "Live-Ergebnisse. Starten Sie sie, um jeden Check zu sehen.",
    done: "{pass} von {total} bestanden in {time}",
    pass: "bestanden",
    fail: "fehlgeschlagen",
    pending: "wartet",
    checks: {
      cls: "Layoutverschiebung seit dem Laden",
      contrast: "Niedrigster Textkontrast",
      size: "Kleinster Text",
      headings: "Überschriften in Reihenfolge",
      links: "Links mit Namen",
      lang: "Sprache deklariert",
    },
    thresholds: {
      cls: "0,000",
      contrast: "4,5:1 oder mehr",
      size: "13 px oder mehr",
      headings: "Ein h1, keine übersprungen",
      links: "Jeder Link",
      lang: "Passt zur Seite",
    },
    yes: "Ja",
    no: "Nein",
    outOf: "{n} von {total}",
    release: "Release-Prüfungen",
    releaseGates: {
      lighthouse: "Lighthouse: 95 oder höher in jeder Kategorie",
      axe: "axe: keine Verstöße",
      cls: "Layoutverschiebung: null, auf jeder Seite",
    },
    latest: "Letzter Lauf",
    latestOk: "bestanden",
    latestFail: "nicht bestanden",
    latestUnavailable: "Letzter Lauf nicht verfügbar",
    viewRun: "Lauf ansehen",
    note: "Sie laufen bei jedem Pull Request und blockieren den Merge, wenn eine durchfällt.",
    source: "Den Status liest die Seite beim Öffnen dieses Tabs von GitHub.",
  },
  ask: {
    summaryOn: "An",
    summaryOff: "Aus",
  },
  status: {
    summaryGates: "{pass} von {total} bestanden",
  },
} satisfies typeof En.config;
