import type * as En from "../en/work";

// The German text of the Work section. A machine translation of ../en/work.ts.
export const workSection = {
  entries: {
    "hi-marley": {
      title: "Hi Marley",
      result:
        "Eine Plattform für die Schadenbearbeitung schrittweise neu aufbauen: in Figma erkunden, im programmierten Prototyp entscheiden, bewährte Muster im Produktionscode fertigstellen.",
    },
    klaviyo: {
      title: "Klaviyo",
      result:
        "Vier Jahre Designleitung, während die Organisation von 12 auf 80 Personen wuchs: die Systeme, Reviews und Personalpraktiken, die die Qualität hielten, und die Experimente und Sprachen, die das Geschäft voranbrachten.",
    },
    hypoth: {
      title: "Hypoth",
      result:
        "Mein Studio für KI-Produkte. Zwei habe ich bis zur Beta gebracht, beide eingestellt und veröffentlicht, was das erste mich gelehrt hat.",
    },
    olllo: {
      title: "olllo",
      result:
        "Eine wöchentliche Karriere-Reflexion. Dreißig Menschen trugen sich in die Warteliste ein, drei nutzten olllo nach einem Monat noch, und niemand zahlte.",
    },
    wren: {
      title: "Wren",
      result: "Gespeicherte Artikel als vertonte Folge, wöchentlich oder auf Abruf.",
    },
    wayshell: {
      title: "Wayshell",
      result:
        "Eine native Mac-App, die Claude Code für Produktmanager und Designer verständlich machte. Ich habe sie bis zu einem funktionierenden Prototyp gebaut und nicht veröffentlicht.",
    },
    "olllo/the-honest-post-mortem": {
      title: "Das ehrliche Post-Mortem",
      result:
        "Ich habe ein Produkt ausgeliefert, dem die Leute bescheinigten, ein echtes Problem zu lösen. Selbst ohne Bezahlschranke kam fast niemand, um es zu nutzen. Hier steht, was ich am Unterschied zwischen Wollen und Tun übersehen habe.",
    },
    "olllo/culture-as-code": {
      title: "Kultur als Code · Speckit + Durchsetzung",
      result:
        "Ich habe die Leitplanken, die ein Team von 10 bräuchte, für ein Team von 1 gebaut, weil sich Disziplin nirgends so schnell summiert wie beim Ausliefern im Alleingang.",
    },
    "olllo/ai-product-craft": {
      title: "KI-Produkthandwerk",
      result:
        "KI-Features fühlen sich nur dann gut an, wenn Modell, Latenz, Zuverlässigkeit und UX zusammen gestaltet werden, statt sie übereinanderzuschichten.",
    },
    "olllo/architecture-and-technology": {
      title: "Architektur & Technologie",
      result:
        "Ein solo gebautes Turborepo mit 38 ausgelieferten Features für Web, native Mobil-App und PWA ruht auf einer Handvoll tragender Entscheidungen.",
    },
    "olllo/growth-engineering-experiments": {
      title: "Experimente im Growth Engineering",
      result:
        "Ich habe den Growth-Stack gebaut (Warteliste, Umfragen, Drip-Sequenzen, dauerhaft kostenlose Zugänge), und selbst die kostenlose Kohorte kam nicht. Hier ist die Geschichte der Instrumentierung.",
    },
    "olllo/design-system-across-web-and-native": {
      title: "Designsystem für Web + Native",
      result:
        "Eine PWA, eine Next.js-Web-App und eine native Expo-App ohne Designteam visuell konsistent zu halten, ist ein Systemproblem, kein Komponentenproblem.",
    },
    internationalization: {
      title: "Internationalisierung bei Klaviyo",
      result:
        "Klaviyo ging bis Oktober 2024 von nur Englisch auf sieben Sprachen. Französisch kam zuerst, im Q2 2024. In diesem Quartal war Frankreich das Land mit dem schnellsten Neugeschäftswachstum, mit einem Plus von mehr als 65 % gegenüber dem Vorquartal, und der CFO brachte den Trend mit dem französischen Launch in Verbindung.",
      why: "Klaviyo ging im September 2023 mit einem rein englischsprachigen Produkt an die Börse, als rund 31 % des Umsatzes international waren.",
      part: "Ich habe die Designstrategie als einer von drei Verantwortlichen der Initiative geleitet. Ich habe das Audit durchgeführt, die Sprachregeln im Designsystem verankert, die Spracheinstellungen gestaltet und die Gestaltung des Ablaufs für E-Mail-Übersetzungen verantwortet. Außerdem habe ich die Zahlenformatierung spezifiziert, die Engineers gebaut haben.",
    },
    "ascent-design-system": {
      title: "Das Ascent Design System",
      result:
        "Bis Juli 2023, nach zwei Jahren, hatte Ascent bei Klaviyo 81 % von rund 2.700 alten Formularkomponenten ersetzt. Das größere Ziel verfehlte es: 90 % der gesamten Arbeit bis Ende 2022 mit dem System zu bauen.",
      why: "Jahre des Wachstums hatten Schulden bei Technik, Usability und Konsistenz hinterlassen. Jedem Teil der App sah man an, wer ihn gestaltet hatte.",
      part: "Ich war Gründungs-PM, Designer und Architekt des Systems. Die Leute für die beiden Teams dahinter habe ich von null an eingestellt, und die Dokumentationsseite habe ich selbst gebaut.",
    },
    "design-quality-at-scale": {
      title: "Designqualität im großen Maßstab",
      result:
        "In der zweiten Jahreshälfte 2024 habe ich bei Klaviyo in mehr als 160 Design-Reviews die endgültige Entscheidung getroffen. Produktmanagement, Design und Engineering sagten mir, sie fühlten sich besser unterstützt. Ob das Produkt besser wurde, hat niemand gemessen.",
      why: "Die Designorganisation wuchs von 12 auf 80 Personen. Die Entwürfe hatten angefangen, das Organigramm widerzuspiegeln, und die App hatte dadurch uneinheitliche Muster.",
      part: "Ich war für die Designqualität verantwortlich und habe den Review-Prozess dreimal neu aufgebaut. Eine Person aus dem Team (Lead Designer) machte die Reviews mit mir, und die endgültige Entscheidung lag bei mir.",
    },
    "free-to-paid-experiments": {
      title: "Experimente: von kostenlos zu zahlend",
      result:
        "Ein Experiment steigerte die 7-Tage-Conversion von kostenlos zu zahlend bei neuen Konten um 14 %, von 3,95 % auf 4,50 %. Das andere habe ich nach etwa zwei Wochen beendet, weil es die Aktivierung senkte.",
      why: "Die Conversion von kostenlos zu zahlend zu steigern, gehörte 2024 zu den obersten Prioritäten des Performance-Marketing-Teams von Klaviyo, und frühere Experimente hatten daran nichts geändert.",
      part: "Ich war der Produktmanager und der Designer. Ich habe die PRDs geschrieben, jedes Experiment gestaltet und die Arbeit mit einer Person im Engineering-Praktikum durchgeführt, im neuen Web-Experience-Team, für dessen Aufbau ich mich mit eingesetzt hatte.",
    },
    "people-systems": {
      title: "People-Systeme für eine wachsende Designorganisation",
      result:
        "Der Engagement-Wert meiner Organisation bei Klaviyo stieg von 83 % im September 2023 auf 92 % im Herbst 2024, 22 Punkte über dem Unternehmensdurchschnitt. Fünf oder sechs Personen beantworteten jede Frage, also sehe ich darin ein Signal und nicht mehr.",
      why: "Die Umfrage vom September 2023 hatte auf ein Problem mit der Fairness der Leistungsbeurteilungen hingewiesen, und die Karriereleiter hatte Grauzonen, auf die Designer und Führungskräfte immer wieder stießen.",
      part: "Ich habe die Karriereleiter geschrieben, die zugehörigen Tracker und die Beförderungsrichtlinien, nach denen das Design-Leadership-Team kalibrierte.",
    },
    "fidelity-by-intent": {
      title: "Detailtreue nach Zweck",
      result:
        "Neue Einstellungen, gebaut nach der Struktur eines Code-Prototyps, erreichten im November 2025 alle Kunden von Hi Marley. Ein Jahr später hatten andere Engineers zwei Drittel der Einstellungsseiten auf demselben Framework gebaut. Für die Arbeitsweise dahinter gibt es noch kein gemessenes Ergebnis.",
      why: "Bei statischen Figma-Übergaben übersetzten Engineers Bilder, und Stakeholder reagierten auf Screenshots. Nichts konnte einen echten Ablauf mit Daten und Zuständen zeigen.",
      part: "Ich habe das Modell festgelegt, den Prototyp gebaut und einen erheblichen Teil des Frontends der Einstellungen selbst geschrieben.",
    },
    "call-voicemail-cards": {
      title: "Vom Wildwuchs zu einer gemeinsamen Karte für Sprachinhalte",
      result:
        "Die Anrufkarte, die ich gestaltet und gebaut habe, wurde im November 2026 bei Hi Marley ausgeliefert, und ein zweites Team hat begonnen, die Komponente zu nutzen. Der erste Versicherer soll sie im Dezember aktivieren. Ihre Wirkung hat noch niemand gemessen.",
      why: "Sachbearbeiter mussten einen Anruf in einem Fall öffnen und Zusammenfassung, Transkription und Aufnahme sehen können. Die Unterhaltung stellte Sprachinhalte bereits auf vier verschiedene Arten dar.",
      part: "Ich habe die Kartenfamilie gestaltet und die Komponente selbst gebaut. Die Anruffunktion, ihre Daten und die Telefonanbindung gehören anderen Teams.",
    },
    "app-shell": {
      title: "App-Shell-Evolution bei Hi Marley",
      result:
        "Eine neu gestaltete Anwendungs-Shell mit Platz für das, was die Plattform als Nächstes tut.",
    },
  },

  groups: {
    "hi-marley": "Hi Marley",
    klaviyo: "Klaviyo",
    vertex: "Vertex",
    hypoth: "Studio",
  },

  labels: {
    breadcrumb: "Seitenpfad",
    figureDescription: "Bildbeschreibung",
    viewFullSize: "In voller Größe ansehen",
    transcript: "Transkript",
    firstPublished: "Zuerst veröffentlicht auf {place}, {date}.",
    table: "Tabelle: {caption}",
    code: "Codebeispiel",
    recreated: "Für diese Fallstudie nachgebaut.",
    startHere: "Hier anfangen",
    period: "{from} bis {to}",
    screensNote: "Die Bilder auf dieser Seite enthalten englischen Text.",
    allStudies: "Alle {count} Fallstudien bei {company}",
    moreFrom: "Weitere Fallstudien bei {company}",
  },

  studio: {
    headline: "Ein Studio für die Fragen, die mich nicht losließen.",
    intro: [
      "Hypoth war mein Studio für KI-Produkte, von Juni 2025 bis Dezember 2026. Jedes Produkt prüfte eine aufgeschriebene Frage. Zwei davon habe ich gestaltet, entwickelt und bis zur Beta gebracht, beide eingestellt und veröffentlicht, was das erste mich gelehrt hat.",
      "Die interessanten KI-Produkte werden nicht von Leuten kommen, die raten, was KI gut kann. Sie werden von Leuten kommen, die konkrete Fragen stellen und bereit sind, öffentlich falschzuliegen.",
    ],
    experimentsHeading: "Experimente",
    experiments: {
      olllo: {
        code: "H-01",
        name: "olllo",
        question:
          "Kann eine wöchentliche Reflexion mehr für eine Karriere tun als ein Jahresgespräch?",
        status: "Eingestellt",
        note: "",
      },
      wren: {
        code: "H-02",
        name: "Wren",
        question:
          "Kann aus der Später-lesen-Liste, zu der Sie nie kommen, der Podcast werden, den Sie wirklich zu Ende hören?",
        status: "Eingestellt",
        note: "Ich habe es eingestellt, weil die Rechnung nicht aufging. Niemand hatte bezahlt, jeder kostenlose Nutzer kostete jeden Monat Geld, und ich glaubte nicht, dass die Leute einen Preis zahlen würden, der das deckt.",
      },
      wayshell: {
        code: "H-03",
        name: "Wayshell",
        question: "Kann die furchteinflößendste App auf Ihrem Mac die nützlichste werden?",
        status: "Prototyp, nicht veröffentlicht",
        note: "Während ich daran baute, wurde Claude Code zu der einen Oberfläche für Änderungen, Nutzung und Terminal, die Wayshell sein wollte. Die Idee war nicht mehr eigenständig, also hörte ich auf.",
      },
    },
    principlesHeading: "Prinzipien",
    principles: [
      {
        title: "Ich schrieb zuerst die Frage auf.",
        body: "Jedes Experiment begann als ein aufgeschriebener Satz, verbindlich genug, um ihn an einer festgelegten Messlatte zu prüfen. Konnte ich ihn nicht aufschreiben, baute ich es nicht.",
      },
      {
        title: "Ich lieferte schmal aus.",
        body: "Eine Hypothese pro Produkt. Klare Vorstellungen davon, für wen es war und wie Erfolg aussah. Keine Plattformen, keine Suiten.",
      },
      {
        title: "Ich veröffentlichte das Ergebnis.",
        body: "Ob die Hypothese hielt oder nicht: Ich schrieb auf, was passiert war. Das ehrliche Post-Mortem war Teil der Arbeit, keine Fußnote.",
      },
    ],
    modelHeading: "So lief es ab",
    model: [
      {
        title: "Erst die Hypothese, dann der Code.",
        body: "Der Satz stand ganz oben im Repository, über allem Code.",
      },
      {
        title: "Klein, mit der Disziplin von zehn.",
        body: "Nichts ging weiter ohne Spezifikation. Nichts ohne Doku. Nichts ohne Tests. Eine Verfassung als Datei, bei jeder Änderung durchgesetzt.",
      },
      {
        title: "Ein befristetes Experiment mit vorab gesetzter Messlatte.",
        body: "Jedes Experiment bekam einen festen Zeitraum und eine feste Messlatte für den Erfolg, bevor Code geschrieben wurde. War der Zeitraum um, wurde die Frage beantwortet: weitermachen oder einstellen.",
      },
      {
        title: "Öffentliche Post-Mortems statt Pivot-Geschichten.",
        body: "Hielt die Hypothese nicht, stand es so auf der Seite, im Detail und mit Zahlen.",
      },
    ],
  },

  olllo: {
    headline: "Kann eine wöchentliche Reflexion mehr für eine Karriere tun als ein Jahresgespräch?",
    intro: [
      "Nicht als Produkt, zu dem die Leute zurückkamen. Dreißig Menschen trugen sich in die Warteliste ein. Von zwanzig, die nach einer Karte gefragt wurden, legten zwei ein Konto an, und niemand schloss die Einrichtung ab. Von zehn, die ohne Zahlung eingeladen wurden, legten neun ein Konto an, fünf schlossen die Einrichtung ab, und drei nutzten es einen Monat später noch. Niemand zahlte.",
      "Im März 2026 beschloss ich aufzuhören, im Mai schloss ich olllo für die Nutzer, und ich veröffentlichte sechs Fallstudien darüber, was das Projekt mich gelehrt hat.",
    ],
    didHeading: "Was olllo tat",
    did: [
      {
        title: "Es hielt Arbeit fest, solange sie frisch war.",
        body: "Die Leute notierten Erfolge, Gelerntes und lose Gedanken in dem Moment, in dem es passierte. Es gab keine tägliche Serie, die reißen konnte.",
      },
      {
        title: "Es bat am Freitag um fünf Minuten.",
        body: "Drei kurze Fragen, und die Woche war festgehalten. Das Ritual war kurz genug, um es beizubehalten.",
      },
      {
        title: "Es zeigte den langen Bogen.",
        body: "Quartals- und Jahresansichten setzten sich von selbst aus dem zusammen, was die Leute schrieben.",
      },
      {
        title: "Es blieb standardmäßig privat.",
        body: "Nichts verließ olllo, es sei denn, die Person entschied sich, es zu senden.",
      },
    ],
    videoHeading: "olllo im Einsatz",
    videoTitle: "Ein Rundgang durch olllo",
    studiesHeading: "Sechs Fallstudien",
    studiesIntro:
      "Sechs Blicke auf dasselbe Projekt. Jeder steht für sich. Wenig Zeit? Lesen Sie zuerst „Das ehrliche Post-Mortem“.",
    screensHeading: "In der App",
    screens: {
      "weekly-reflection":
        "Eine abgeschlossene wöchentliche Reflexion in olllo, mit Erfolgen, die zu einem Ziel passen, weiteren Erfolgen und Herausforderungen.",
      "star-accomplishment":
        "olllo macht aus einem kurzen Chat über einen behobenen Login-Bug eine Geschichte aus Situation, Aufgabe, Handlung und Ergebnis.",
      "career-goals":
        "olllo entwirft ein Karriereziel für sechs Monate, mit Anzeichen für Fortschritt und Erfolgskriterien.",
    },
    slidesHeading: "Die Kampagne",
    slidesIntro:
      "Eine Auswahl der Slides, die ich auf LinkedIn gepostet habe, während die Warteliste offen war, nicht in der ursprünglichen Reihenfolge.",
    slides: {
      mission:
        "Unsere Mission: allen Berufstätigen helfen, mit Klarheit, Zuversicht und Unterstützung zu wachsen.",
      "big-growth": "Großes Wachstum entsteht aus kleinen Momenten.",
      "42-percent":
        "Wer seine Ziele aufschreibt, berichtet von einer um 42 % höheren Zielerreichung.",
      "your-work":
        "Ihre Arbeit. Ihre Geschichte. Ihre Daten. olllo ist für Mitarbeitende gemacht, nicht für ihre Vorgesetzten.",
      "quarter-ends": "Blackout, wenn die Beurteilung ansteht? olllo ist für Sie.",
      "pop-quiz": "Die Beurteilung sollte sich nicht wie ein unangekündigter Test anfühlen.",
      "tip-reflect-weekly":
        "Tipp: Reflektieren Sie wöchentlich, nicht jährlich. Nehmen Sie sich jeden Freitag fünf Minuten dafür.",
      "good-manager":
        "Gute Vorgesetzte helfen Ihnen, Fortschritte im Blick zu behalten. Ein gutes System auch.",
      "employee-first-1": "Ihre Daten. Ihre Geschichte.",
      "employee-first-2":
        "Bei olllo stehen die Mitarbeitenden an erster Stelle. So begleitet Ihre Entwicklung Sie durch Ihre ganze Karriere.",
      "founder-1": "Warum ich olllo baue, mit einem Foto von Jason Grant.",
      "founder-2":
        "Immer wieder sah ich, wie sich die Erfolge von Kollegen über Tools verstreuten, Wochen ineinander verschwammen und die Beurteilungszeit in Hektik ausartete.",
      "founder-3":
        "Ich wollte etwas schaffen, das sich anfühlt wie eine Führungskraft, die einem den Rücken stärkt, als wöchentliche Gewohnheit.",
      "olllo-map-1": "olllo ist eine einfache Karte.",
      "olllo-map-2": "Ursprung: wo Sie angefangen haben.",
      "olllo-map-3": "Zuhören, lernen, aufsteigen: wie Sie wachsen, Woche für Woche.",
      "olllo-map-4": "Ergebnis: wohin Sie unterwegs sind.",
      "olllo-map-5": "Denn Fortschritt ist nicht ein großer Moment, sondern die Wochen dazwischen.",
      "visible-goals-1": "Machen Sie Ihre Ziele sichtbar.",
      "visible-goals-2":
        "Mit olllo halten Sie das Ziel in Sekunden fest, notieren Fortschritte, wenn sie passieren, und ziehen jede Woche Bilanz.",
      "visible-goals-3":
        "Denn Ziele scheitern nicht an fehlendem Ehrgeiz. Sie scheitern, wenn sie unsichtbar sind.",
      fades: "olllo hilft Ihnen festzuhalten, was Sie bewirken, bevor es verblasst.",
    },
  },

  wayshell: {
    headline: "Kann die furchteinflößendste App auf Ihrem Mac die nützlichste werden?",
    intro: [
      "Ich habe es nie herausgefunden. Ich habe Wayshell im Juni 2026 bis zu einem funktionierenden Prototyp gebaut, und sein Validierungsplan wurde nie durchgeführt.",
      "Es war eine native Mac-App, die Claude Code für Produktmanager und Designer verständlich machte: darunter ein echtes Terminal, darüber ein Produkt, das man lesen konnte. Sie führte Claude Code selbst aus, mit dem eigenen Claude-Konto.",
      "Während ich daran baute, wurde Claude Code zu der einen Oberfläche für Änderungen, Nutzung und Terminal, die Wayshell sein wollte. Die Idee war nicht mehr eigenständig, also hörte ich auf.",
    ],
    didHeading: "Was es tat",
    did: [
      {
        title: "In Minuten eingerichtet.",
        body: "Eine signierte Mac-App zum Herunterladen. Sie verbanden Ihr eigenes Claude-Konto und erreichten in einem Beispielprojekt ein erstes nützliches Ergebnis, ohne etwas anderes zu installieren.",
      },
      {
        title: "Immer orientiert, immer sicher.",
        body: "Es zeigte immer, in welchem Ordner und Branch Sie waren, fing einen zerstörerischen Befehl ab, bevor er lief, bot einen Ausweg, der immer funktionierte, und hielt Ihre Arbeit sicher, wenn etwas schiefging.",
      },
      {
        title: "Es erklärte sich selbst.",
        body: "Ein Hilfebereich beschrieb Befehle in einfachen Worten. Fehler sagten, was schiefgelaufen war und was als Nächstes zu tun war. Sie konnten Claude wie einem Menschen schreiben und zu früheren Unterhaltungen zurückkehren.",
      },
      {
        title: "Es zeigte, was Claude tat.",
        body: "Woran es gerade arbeitete, eine sichere Art, es anzuhalten, ein Vorher-Nachher jeder geänderten Datei, ob eine ausstehende Aktion sicher war, und wie viel Ihres Kontingents übrig war.",
      },
    ],
    screensHeading: "Die App",
    screens: {
      workspace:
        "Wayshell, geöffnet im eigenen Repository: der Dateibaum, ein Vorher-Nachher von CLAUDE.md seit Beginn der Unterhaltung und der Hilfebereich, der Befehle wie ls und cd in einfachen Worten beschreibt.",
    },
  },

  wren: {
    headline:
      "Kann aus der Später-lesen-Liste, zu der Sie nie kommen, der Podcast werden, den Sie wirklich zu Ende hören?",
    intro: [
      "Für die Menschen, die es ausprobiert haben: ja. Wren lief ab April 2026 als private Beta, mit 22 Testern und mindestens 98 Folgen, und im Dezember habe ich es eingestellt.",
      "Es machte aus den Artikeln, die eine Person gespeichert hatte, eine vertonte Folge, wöchentlich oder auf Abruf. Tester sagten, ihr Lesestapel fühle sich damit abgearbeitet an.",
      "Ich habe es eingestellt, weil die Rechnung nicht aufging. Niemand hatte bezahlt, jeder kostenlose Nutzer kostete jeden Monat Geld, und ich glaubte nicht, dass die Leute einen Preis zahlen würden, der das deckt.",
    ],
    didHeading: "So funktionierte es",
    did: [
      {
        title: "Speichern.",
        body: "Die Leute speicherten alles Lesenswerte, von Essays bis zu Newslettern, über das Teilen-Menü des iPhones, per E-Mail oder mit einer Chrome-Erweiterung.",
      },
      {
        title: "Warten.",
        body: "Wren machte aus der Liste ein Skript, zugeschnitten auf das, was sie gespeichert hatten, und vertonte es dann.",
      },
      {
        title: "Hören.",
        body: "Die Folge war bereit für einen Spaziergang oder den Arbeitsweg.",
      },
    ],
    tonesHeading: "Vier Tonlagen, neun Stimmen",
    tones: [
      { title: "Default", body: "Ausgewogen und im Gesprächston." },
      {
        title: "Casual & Witty",
        body: "Ein Freund mit schiefem Lächeln. Trockene Randbemerkungen, ein wenig respektlos.",
      },
      { title: "Direct & Sharp", body: "Einfache Worte. Kurze Sätze. Das Wichtigste zuerst." },
      { title: "Energetic", body: "Lebendige Verben und hohes Tempo. Nie atemlos." },
    ],
    voices:
      "Die Tonlage änderte, wie das Skript geschrieben war. Die Stimme änderte, wer es las: Alloy, Ash, Coral, Echo, Fable, Nova, Onyx, Sage oder Shimmer. Heikle Themen blieben sachlich, egal welche Tonlage gewählt war.",
    pipelineHeading: "So entstand eine Folge",
    pipeline: [
      { title: "Sortieren", body: "Jeder Artikel kam zu einem Thema." },
      { title: "Planen", body: "Aus Artikeln wurden Kapitel, jedes mit einem Wortbudget." },
      { title: "Schreiben", body: "Ein Kapitel nach dem anderen, jeweils aus seinen Artikeln." },
      {
        title: "Zusammenfügen",
        body: "Die Übergänge wurden überarbeitet und wiederholte Fakten gestrichen.",
      },
      {
        title: "Eröffnen",
        body: "Die Einleitung kam zuletzt, damit sie sagen konnte, was die Folge wirklich enthielt.",
      },
      {
        title: "Prüfen",
        body: "Das Skript wurde nach typischen KI-Floskeln und nach Abkürzungen durchsucht, die die Stimme falsch lesen würde.",
      },
      { title: "Vertonen", body: "Ein Stimmmodell las das fertige Skript." },
    ],
    screensHeading: "Die App",
    screens: {
      "queue-empty":
        "Die leere Warteschlange von Wren, mit drei Wegen zum Speichern: E-Mail, Teilen-Menü und Chrome.",
      player:
        "Der Player von Wren, mit zwei Folgen in den Farben ihrer Themen. Die Titel sind unkenntlich gemacht.",
      tone: "Die Einstellung für die Tonlage, ausgewählt ist Casual & Witty.",
      voice: "Die Einstellung für die Stimme, ausgewählt ist Nova aus neun Stimmen.",
      "format-time":
        "Die Einstellung für das Format: eine Folge in gewählter Länge oder eine pro Thema.",
    },
    dataHeading: "Was mit den Daten geschah",
    data: "Die Dienste von Wren sind abgeschaltet. Jedes Konto, jeder gespeicherte Artikel und jede Folge wurde gelöscht. Nichts auf dieser Seite sammelt irgendetwas.",
  },
} satisfies typeof En.workSection;
