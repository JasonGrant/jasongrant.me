import type * as En from "../en/studies";

// German study text: the same structure as the English extraction in ../en/studies.ts.
// The recreated product screens, concept demos and figures stay English (spec Non-Goals).
export const studies = {
  internationalization: {
    title: "Internationalisierung bei Klaviyo",
    description:
      "Wie eine Initiative im Designsystem ein Produkt rechtzeitig erwischte, bevor es auf Deutsch kaputt ausgeliefert wurde, und welche Einstellungen, Formate und welcher Übersetzungsablauf daraus entstanden.",
    role: "Designstrategie, Design Lead, praktische Designarbeit, People Leader, Verantwortlicher für die Unternehmensinitiative (einer von dreien)",
    timelineLabel: "Dezember 2022 bis Oktober 2024",
    milestones: [
      "Offizieller Auftakt und i18n-Fähigkeit des Designsystems",
      "Anbieterauswahl, Frameworks, Werkzeuge und Einstellungen",
      "Engineering-übergreifende Unterstützung für den französischen Launch",
      "Fünf weitere Sprachen: Deutsch, Portugiesisch, Koreanisch, Spanisch, Italienisch",
      "Kunden lokalisieren für ihre eigenen Kunden",
    ],
    blocks: {
      overview: {
        heading: "Überblick",
        body: [
          "Die Arbeit reichte von einem ersten Audit im Dezember 2022 bis zu sieben verfügbaren Sprachen im Oktober 2024.",
          [
            "Das war zunächst eine informelle ",
            { term: "i18n" },
            "-Erwartung im Unternehmen, bevor es im Q4 2023 zur offiziellen Initiative wurde. In Erwartung dessen hatte das Designsystem-Team die Komponentenarbeit bereits auf ",
            { term: "globalization" },
            " ausgerichtet, damit das Produkt nicht bei null anfängt, sobald die Initiative offiziell wird.",
          ],
          "Als die Initiative offiziell war, übernahm ich die Aufgabe zu definieren, was Internationalisierung für das Designteam konkret bedeutet: welche Muster sich ändern mussten, welche Richtlinien noch fehlten und wie Designarbeit künftig daraufhin bewertet wird.",
        ],
      },
      "pre-ipo-audit": {
        heading: "Audit vor dem Börsengang",
        body: [
          "Vor dem Börsengang wollte die Führung eine klare Ausgangslage: Wie weit war das Produkt? Das Audit wurde auf alle öffentlich sichtbaren Oberflächen ausgeweitet, in vier Bereichen: Performance (Lighthouse-Werte), Einsatz des Designsystems, Internationalisierung und Barrierefreiheit.",
          "Es umfasste 175 Seiten der App. Die Marketing- und Support-Websites wurden nur auf Barrierefreiheit bewertet. Die Tabelle unten ist aufgebaut wie das Original, mit erfundenen Seiten und Werten.",
          "Die Ergebnisse habe ich als Dashboard veröffentlicht. Die Internationalisierung war einer der vier Bereiche, und das Audit zeigte, wie viel im Produkt noch von einer einzigen Sprache und einem einzigen Locale ausging.",
          [
            "Der Rest dieser Fallstudie zeigt, was daraus entstand: die Richtlinien, die das Team übernahm (gestützt auf echte, veröffentlichte Regeln; probieren Sie die Demos unten aus), sowie die Einstellungen und der ",
            { term: "translation" },
            "-Ablauf, die das Produkt brauchte, um ein gewähltes ",
            { term: "locale" },
            " tatsächlich umzusetzen.",
          ],
        ],
        midFigure:
          "Eine nachgebaute Audit-Tabelle mit zehn erfundenen Seiten. Jede Zeile zeigt den Anteil der Designsystem-Komponenten, die Zahl der Abstandsprobleme bei Rechts-nach-links-Schrift, ob deutscher Text abgeschnitten war, die Zahl der Probleme mit der Barrierefreiheit und einen Performance-Wert.",
      },
      kickoff: {
        heading: "Das erste Audit",
        body: [
          "Ich begann nur mit dem Produkt. Ich stellte die Oberfläche per maschineller Übersetzung auf Deutsch um und testete die Erfahrung selbst, um zu sehen, wo sie auseinanderfiel.",
          "Das Audit brachte sofort Probleme ans Licht. Buttons wurden mitten im Wort abgeschnitten. Dropdowns, die in Sätzen eingebettet waren, blieben verwaist zurück, sobald sich die Satzstellung änderte. Zahlen behielten die US-Formatierung, egal bei welchem Locale.",
        ],
      },
      "text-expansion-demo": {
        intro: [
          "Die größte Einzelquelle neuer Bugs. Allein Deutsch kann über 80 % länger werden als der englische Ausgangstext. Eine abgeschnittene Übersetzung sieht nicht nur schlecht aus, sie kann unbemerkt etwas anderes sagen.",
        ],
        staticCaption:
          "Das englisch-deutsche Textpaar erscheint in voller Breite ohne Kürzung, neben der Tabelle der W3C-Erweiterungsstufen.",
      },
      "word-order-demo": {
        intro: [
          "Ein Bedienelement in einen Satz einzubetten setzt voraus, dass sich die Wortstellung nie ändert. Sie ändert sich ständig, von Sprache zu Sprache.",
        ],
        staticCaption:
          "Der englische Satz mit eingebettetem Element wird korrekt dargestellt; darunter folgt das korrigierte Muster.",
      },
      "formatting-demo": {
        intro: [
          [
            "Zahlen, Prozentwerte und Währungen werden nicht nur übersetzt, sie werden je ",
            { term: "locale" },
            " anders formatiert. Diese Tabelle ist live: Sie ruft die Formatierungs-API Ihres Browsers auf, dieselbe, die das Produkt nutzt.",
          ],
        ],
        staticCaption:
          "Die Tabelle zeigt vorformatierte englische Werte (en-US) für Zahl, Prozent, Währung und kompakte Währung.",
      },
      "flags-demo": {
        intro: [
          "Eine Flagge steht für ein Land. Sie hat nie zuverlässig für eine Sprache gestanden, und beides gleichzusetzen verursacht echte Probleme.",
        ],
        staticCaption:
          "Das Beispiel mit Länderflaggen und die korrigierte Sprachliste nur mit Text werden statisch dargestellt.",
      },
      "design-work-intro": {
        heading: "Designs der Phase 1",
        navLabel: "Designs Phase 1",
        body: [
          [
            "Richtlinien fangen Probleme innerhalb einzelner Komponenten ab. Der erste strukturelle Baustein war das ",
            { term: "locale" },
            "-Modell selbst: wo eine Spracheinstellung liegt und für wen sie gilt. Zwei Ebenen, ein Standard der Organisation und eine persönliche Überschreibung, jeweils mit Live-Vorschau, bevor etwas gespeichert wird.",
          ],
        ],
      },
      "org-settings-segment": {
        title: "Einstellungen der Organisation",
        steps: [
          {
            caption:
              "Die Geschäftssprache legt den Standard für alle neuen Teammitglieder fest, die diesem Konto beitreten.",
            narrationText:
              "Die Geschäftssprache legt den Standard für alle neuen Teammitglieder fest, die diesem Konto beitreten.",
          },
          {
            caption:
              "Die Umstellung auf Französisch ändert, was jede neue Anmeldung standardmäßig sieht, nicht nur dieser eine Nutzer.",
            narrationText:
              "Die Umstellung auf Französisch ändert, was jede neue Anmeldung standardmäßig sieht, nicht nur dieser eine Nutzer.",
          },
          {
            caption:
              "Das Geschäftsformat ist davon getrennt; es steuert, wie jeder Bericht Zahlen, Daten und Währungen darstellt.",
            narrationText:
              "Das Geschäftsformat ist davon getrennt; es steuert, wie jeder Bericht Zahlen, Daten und Währungen darstellt.",
          },
          {
            caption:
              "Mit Frankreich als Einstellung wechselt jeder Bericht im Konto auf französische Konventionen.",
            narrationText:
              "Mit Frankreich als Einstellung wechselt jeder Bericht im Konto auf französische Konventionen.",
          },
          {
            caption: "Die Vorschau aktualisiert sich sofort, bevor jemand die Änderung bestätigt.",
            narrationText:
              "Die Vorschau aktualisiert sich sofort, bevor jemand die Änderung bestätigt.",
          },
          {
            caption:
              "Wieder getrennt: In welche Sprachen können Inhalte überhaupt übersetzt werden?",
            narrationText:
              "Wieder getrennt: In welche Sprachen können Inhalte überhaupt übersetzt werden?",
          },
          {
            caption:
              "Hier sind Französisch und Deutsch ausgewählt; nur diese Sprachen bietet der E-Mail-Ablauf später in dieser Fallstudie an.",
            narrationText:
              "Hier sind Französisch und Deutsch ausgewählt; nur diese Sprachen bietet der E-Mail-Ablauf später in dieser Fallstudie an.",
          },
          {
            caption: "Mit „Speichern“ gilt jede Änderung für die gesamte Organisation.",
            narrationText: "Mit „Speichern“ gilt jede Änderung für die gesamte Organisation.",
          },
          {
            caption:
              "Gespeichert. Die Organisation nutzt jetzt standardmäßig Französisch, formatiert für Frankreich.",
            narrationText:
              "Gespeichert. Die Organisation nutzt jetzt standardmäßig Französisch, formatiert für Frankreich.",
          },
        ],
      },
      "personal-settings-segment": {
        title: "Persönliche Einstellungen",
        steps: [
          {
            caption:
              "Persönliche Einstellungen überschreiben den Geschäftsstandard, aber nur für dieses eine Konto.",
            narrationText:
              "Persönliche Einstellungen überschreiben den Geschäftsstandard, aber nur für dieses eine Konto.",
          },
          {
            caption: "Dieses Teammitglied bevorzugt Deutsch. Niemand sonst im Team ist betroffen.",
            narrationText:
              "Dieses Teammitglied bevorzugt Deutsch. Niemand sonst im Team ist betroffen.",
          },
          {
            caption:
              "Das persönliche Format folgt derselben Überschreibung: deutsche Konventionen für Datum, Zahlen und Währung.",
            narrationText:
              "Das persönliche Format folgt derselben Überschreibung: deutsche Konventionen für Datum, Zahlen und Währung.",
          },
          {
            caption:
              "Die Vorschau zeigt die persönliche Wahl, unabhängig vom Standard der Organisation, der eben gesetzt wurde.",
            narrationText:
              "Die Vorschau zeigt die persönliche Wahl, unabhängig vom Standard der Organisation, der eben gesetzt wurde.",
          },
          {
            caption:
              "Gespeichert. Dieses Konto liest jetzt Deutsch, während der Rest der Organisation standardmäßig Französisch nutzt.",
            narrationText:
              "Gespeichert. Dieses Konto liest jetzt Deutsch, während der Rest der Organisation standardmäßig Französisch nutzt.",
          },
        ],
      },
      "phase-1-impact": {
        heading: "Wirkung der Phase 1",
        navLabel: "Wirkung Phase 1",
        body: [
          [
            "Französisch ging zuerst und allein live, im Q2 2024, als erste nicht-englische Sprache, die die Plattform je angeboten hat. Es lief direkt auf dem oben beschriebenen Modell: ein Standard der Organisation, persönliche Überschreibungen und eine Formatierung, die dem ",
            { term: "locale" },
            " folgt statt dem Ausgangstext.",
          ],
          "Die Reaktion kam sofort. In der Telefonkonferenz zu den Zahlen des Q2 2024 nannte Klaviyo Frankreich das Land mit dem schnellsten Neugeschäftswachstum in diesem Quartal und brachte den Trend mit dem französischsprachigen Launch in Verbindung. Im selben Quartal kam SMS in weitere Länder.",
        ],
        calloutFigure: "65%",
        calloutText:
          "Wachstum des Neugeschäfts aus Frankreich gegenüber dem Vorquartal, in dem das französische Produkt erschien.",
        calloutSource: "Klaviyo Telefonkonferenz zum Q2 2024",
      },
      "phase-2-designs": {
        heading: "Designs der Phase 2",
        navLabel: "Designs Phase 2",
        body: [
          "Nachdem Französisch sich bewährt hatte, wuchs die Arbeit an zwei Fronten. Fünf weitere Sprachen, Deutsch, Portugiesisch, Koreanisch, Spanisch und Italienisch, wurden gemeinsam ausgebaut, sodass im Oktober 2024 sieben erreicht waren.",
          [
            "Die größere Designaufgabe war die zweite Front: Kunden sollten ihre eigenen Inhalte für ihr eigenes Publikum lokalisieren können, nicht nur die App-Oberfläche, in der sie arbeiten. Der klarste Fall ist die E-Mail: Eine Marketerin schreibt eine Kampagne für eine mehrsprachige Liste und braucht jede ",
            { term: "translation" },
            ", die mit dem Original synchron bleibt, wenn es sich ändert. Der Ablauf unten führt durch den Weg von der Sprachauswahl bis zur veralteten Übersetzung.",
          ],
        ],
      },
      "email-flow": {
        heading: "Ablauf der E-Mail-Übersetzung",
      },
      impact: {
        heading: "Gesamtwirkung",
        navLabel: "Gesamtwirkung",
        body: [
          "Die Internationalisierung kam als Fundament, nicht als Feature, und die Ergebnisse bauten von dort aufeinander auf.",
          [
            "Der Umsatz außerhalb von Nord- und Südamerika stieg von etwa 31 % des Gesamtumsatzes vor dem Börsengang auf 35 % im Jahr 2025. Im November 2024 nannte ",
            {
              href: "https://www.fool.com/earnings/call-transcripts/2024/11/07/klaviyo-kvyo-q3-2024-earnings-call-transcript/",
              text: "die Finanzchefin lokale Sprachen",
            },
            " „einen wichtigen Türöffner, um mehr Unternehmen auf unsere Plattform zu bringen“.",
          ],
          [
            "Frankreich, Deutschland und Spanien steigerten ihr Neugeschäft im ",
            {
              href: "https://finance.yahoo.com/news/klaviyo-inc-kvyo-q1-2025-072159084.html",
              text: "Q1 2025",
            },
            " jeweils um mehr als 100 % gegenüber dem Vorjahr. Diese Ergebnisse kamen nach meinem Weggang und gehören dem ganzen Unternehmen.",
          ],
          "Im Oktober 2024 waren sieben Sprachen live. Auch die Teams waren neu: Design Systems, Content Design und Internationalisierung wurden in diesem Zeitraum alle von null aufgebaut, zusammen mit dem Ascent Design System, in dem die obigen Richtlinien leben.",
        ],
        calloutFigure: "~42%",
        calloutText:
          "Wachstum der internationalen Umsätze 2025 gegenüber dem Vorjahr, schneller als das Gesamtgeschäft.",
        calloutSource: "Klaviyo Telefonkonferenz zum Q4 2025",
      },
    },
  },
  "app-shell": {
    title: "App-Shell-Evolution bei Hi Marley",
    description:
      "Wie eine am Akkordeon gebundene Versicherungsplattform eine neue Anwendungs-Shell bekam, mit einer einklappbaren Navigationsleiste und einer neu gebauten Detailleiste, ohne die Gewohnheiten von Unternehmensnutzern zu brechen.",
    role: "Design Lead",
    timelineLabel: "Q3 2026",
    milestones: [
      "Einstellungs-Framework und Vereinheitlichung der Komponentenbibliothek",
      "Listenseiten",
      "Thread-Design",
      "Anwendungs-Shell",
    ],
    blocks: {
      overview: {
        heading: "Überblick",
        body: [
          "Das Panel neben jeder Schadenmeldung war ein Akkordeon, und jede neue Fähigkeit nahm den Details der Meldung selbst Platz weg. Ich habe die Anwendungs-Shell neu gestaltet, damit eine Plattform KI-Agenten, Workflows und Partner aufnehmen kann.",
          "Der Grund für die Änderung war nicht optisch. Die alte Shell begrenzte, wie weit das Produkt wachsen konnte.",
          "Ich habe die Shell gestaltet und spezifiziert, einen Code-Prototyp des Ganzen gebaut sowie Rollout und Messung geplant. Getrennte Engineering-Teams haben sie gebaut.",
        ],
      },
      "context-strip": {
        staticDescription:
          "Eine Abfolge in vier Schritten von Q4 2025 bis Q3 2026: Vereinheitlichung von Einstellungen und Komponentenbibliothek (zwei alte Bibliotheken auf ein Designsystem abgelöst), dann Listenseiten, dann Thread-Design, dann die Anwendungs-Shell, bewusst geordnet von den am seltensten genutzten Bereichen der App zu den kritischsten, sodass sich der Ansatz dort bewährte, wo das Risiko am geringsten war, bevor er den Kern erreichte.",
      },
      "state-early-2025": {
        heading: "Hi Marley Anfang 2025",
        navLabel: "Anfang 2025",
        body: [
          "Anfang 2025 war das Produkt eine Plattform für Schadenkommunikation: Sachbearbeiter schrieben Versicherten per SMS, um Anrufe zu vermeiden und die Erfahrung der Versicherten durch zeitnähere Antworten zu verbessern.",
        ],
      },
      "shell-before": {
        caption: "Die Shell Anfang 2025, echte Bildschirme aus einem internen Demokonto.",
        staticDescription:
          "Fünf echte Bildschirme der Hi-Marley-Anwendungs-Shell, wie sie Anfang 2025 aussah, mit Zurück/Weiter durchgeschaltet: der Posteingang und der Tab Details; der Tab Details im Bearbeitungsmodus; der Tab Manage mit Teilnehmern und Sichtbarkeit des Falls; der Bereich Media mit einer einzelnen Sprachnachricht samt KI-Transkription; und der Dialog Create Case, der sich als Dialog über die ganze Shell legt. In allen fünf bietet das rechte Panel nur zwei Tabs, Details und Manage, und jede andere Art von Information konkurriert um denselben Platz.",
      },
      problem: {
        heading: "Das Problem: die Grenze des Akkordeons",
        body: [
          [
            "Das rechte Panel des Posteingangs nutzte ein Akkordeon. Jede neue Fähigkeit, die die Plattform wollte ",
            { em: "(KI-Assistenten, Partner-Integrationen, Workflows, Enterprise-Funktionen)" },
            " hätte einen weiteren Akkordeonbereich verlangt, und jeder Zusatz nahm den Daten vertikalen Platz weg. Auf kleineren Bildschirmen konnten die Kopfzeilen das Panel füllen und für die Daten selbst nichts übrig lassen, ohne Ausweichmöglichkeit.",
          ],
          "Das Akkordeon war der Hauptanlass, aber auch die Shell hatte Altlasten angesammelt. Der reservierte Platz oben und links auf jeder Seite blieb größtenteils ungenutzt.",
        ],
        list: [
          "Bei 1800 × 1169 gehen rund 10 % der Seite an die Navigation, auf kleineren Bildschirmen steigt dieser Anteil.",
          "Die meisten Nutzer haben nur 2 oder 3 Navigationsoptionen, der Platz bleibt weitgehend leer.",
          "Globale Calls-to-Action (CTA) standen neben fallspezifischen.",
          "Das Logo sah klickbar aus, tat aber nichts.",
          "Die Icons waren in der App auseinandergelaufen.",
          "Die Beschriftungen würden eine Übersetzung nicht überstehen, wenn das Produkt nach Kanada geht.",
        ],
        subheading: "Nebenproblem",
        midFigure:
          "Ein schematisches Seitenrechteck, bei dem Top-Leiste und linke Leiste schattiert sind: Die Navigation beansprucht rund 10 % der Seite, gemessen bei 1800×1169.",
        sideFigure:
          "Eine beschriftete Darstellung des rechten Panels vorher: Details und Manage als die zwei Tabs der Shell, darunter gestapelt echte Bereichszeilen (FNOL, Media, Notes) und ein schattierter Streifen für den tatsächlich verfügbaren Platz, sobald eine Kategorie geöffnet ist: 62 % bei 5 Kategorien. Ein segmentiertes Steuerelement (JavaScript erforderlich) lässt Besucher die Zahl der Kategorien auf 7, 8 oder 9 erhöhen, und der verfügbare Anteil sinkt jeweils: 40 %, 30 %, 19 %.",
      },
      "options-explored": {
        heading: "Untersuchte Optionen",
        navLabel: "Untersuchte Optionen",
        body: [],
      },
      "options-explored-figure": {
        staticDescription:
          "Drei untersuchte Optionen, jeweils mit Beschreibung, Pro-Liste, Contra-Liste, einer Checkliste zu fünf Erfolgskriterien und einem schematischen Diagramm. Scrollendes Akkordeon: Pro sind vertraut, minimale Engineering-Änderung, jede Kategorie sichtbar; Contra sind, dass Auf- und Zuklappen Inhalte verschiebt und Aktionen mit Inhalten vermischt sind; erfüllt nur „jede Kategorie sichtbar“. Vertikale Navigationsbuttons: Pro sind volle Panelhöhe, keine Layoutverschiebung, klare Beschriftungen; Contra sind, dass Textbeschriftungen mit wachsenden Kategorien um Platz mit dem Inhalt konkurrieren und es keinen eigenen Ort für Aktionen gibt; erfüllt „keine Layoutverschiebung“, „jede Kategorie sichtbar“ und „volle Panelhöhe“. Dropdown am Titel: Pro sind minimales Chrome, skaliert auf beliebige Anzahl, ein Steuerelement zu lernen; Contra sind, dass die vollständige Kategorieliste verborgen ist und Badges erst nach dem Öffnen sichtbar werden; erfüllt „keine Layoutverschiebung“, „Aktionen getrennt“, „skaliert über 20 Kategorien hinaus“ und „volle Panelhöhe“. Keine der drei Optionen erfüllte alle Kriterien.",
      },
      "design-handoff": {
        heading: "Design-Übergabe",
        navLabel: "Design-Übergabe",
        body: [
          "Das war eine vollständige Design-Übergabe: Getrennte Engineering-Teams bauten den Großteil der Shell nach einer schriftlichen Spezifikation. Das Folgende ist diese Spezifikation: Struktur, Zustände und die genauen Tokens, gegen die Engineering gebaut hat. Weil Barrierefreiheit in der App ein Defizit ist, gab es zusätzliche Beschreibungen, die die Umsetzung leiten und WCAG-Konformität sicherstellen sollten.",
        ],
      },
      "design-handoff-figure": {
        staticDescription:
          "Sieben echte Exporte aus der Design-System-Spezifikation der Shell, mit Zurück/Weiter durchgeschaltet. Struktur des Details-Panels: die ARIA-Landmark-Struktur des Panels, beschrifteter Bereich, Live-Region-Titel, vertikale Tabliste mit ausgeblendeten/sichtbaren Panels verknüpft. Elemente des Details-Panels: jedes Maß in Kopfzeile und Tabliste an ein Design-Token gebunden, dazu Basis-, Hover- und Aktiv-Zustände eines Tablisten-Eintrags. Navigation vorher und nachher: die alte linke Navigationsspalte neben der neuen einklappbaren Seitenleiste, mit passenden nummerierten Hinweisen bis zum Profilmenü und zum Overlay des Resource Center. Navigationscontainer: die eingeklappte und ausgeklappte Breite der Seitenleiste, ihre drei vertikalen Zonen (oben, Mitte, unten) und der jeweils zugeordnete Container-Klassenname. Obere Zone: Logo, Create-Button, Navigationseintrag und Navigationsgruppe, jeweils eingeklappt, ausgeklappt, bei Hover und aktiv, mit Markup und ARIA-Hinweisen. Mittlere Zone: die sechs Zustände des Ein-/Ausklapp-Auslösers samt Button-Markup dahinter. Untere Zone: Ton-Schalter, Hilfe-Auslöser und Profil-Auslöser, jeweils eingeklappt und ausgeklappt mit Hover, dazu das Markup der Sekundärnavigation.",
      },
      solution: {
        heading: "Die Lösung",
        body: [],
      },
      "shell-after": {
        caption:
          "Die neue Shell, an einem echten Bildschirm aus einem internen Demokonto. Der Rollout für alle Versicherer folgt im Januar 2027.",
        staticDescription:
          "Ein echter Bildschirm der neuen Hi-Marley-Shell: die linke Anwendungsnavigation auf Icons eingeklappt, in der Mitte Posteingang und Fallthread, rechts eine vertikale Icon-Leiste mit Bereichen neben einem einzigen Details-Panel in voller Höhe (Customer Information, Case Details und Incident Details), mit Luft zum Atmen und einem gemeinsamen Aktionsbereich unten.",
      },
      risk: {
        heading: "Das Risiko steuern",
        body: [
          "Das Schwierige an einer Shell-Änderung ist nicht das Design, sondern sie an Unternehmensnutzer auszuliefern, die auswendig wissen, wo alles liegt. Deshalb wurde jede Änderung danach eingestuft, wie stark sie das Ortsgedächtnis stört: die kognitiven Kosten, etwas zu verschieben, was die Hand des Nutzers schon kennt.",
          "Am riskantesten ist die Verlagerung von Create Case und der Fallaktionen, denn nach beiden greifen die Leute, ohne hinzusehen.",
          "Um gerade die riskantesten Änderungen im Blick zu behalten, wurden Pendo- und Datadog-Auswertungen vor dem Release eingerichtet. Sie vergleichen die Analysen vor der Änderung mit den Erwartungen danach, sodass sich ein Rückschritt sofort zeigt und nicht erst, nachdem sich genug Versicherer beschwert haben.",
        ],
      },
      "risk-tiers": {
        staticDescription:
          "Drei Risikostufen, geordnet nach der Störung des Ortsgedächtnisses. Hoch: Verlagerungen, für die Nutzer Muskelgedächtnis haben (Create Case und Fallaktionen), bewusst gehandhabt und durch einen rein internen Release abgefedert. Mittel: Zusammenlegungen, die Bereiche verbinden, ohne ihre Auslöser zu verschieben. Niedrig: Austausch von Komponenten bei gleichem Ort und Ablauf.",
      },
      outcome: {
        heading: "Ergebnis",
        body: [
          "Die Navigation sinkt von rund 10 % der Seite auf 2,5 %, wenn sie eingeklappt ist. Die neue Shell geht im Januar 2027 an alle Versicherer, mit einem Schalter, den die Administratoren jedes Versicherers wieder zurückstellen können.",
          "Die Shell war nie für sich genommen das Ziel; sie war das, was zwischen der Plattform und der Erweiterung stand: KI-Agenten, Workflows, Netzwerkpartner. Nichts davon passt in ein Akkordeon.",
          "Die Messlatte für den Rollout ist bewusst defensiv: kein Rückgang bei Aufgabengeschwindigkeit oder Aufgabenerfolg für bestehende Nutzer während des Übergangs.",
          "Diese Messlatte ist ein Ziel, noch kein Ergebnis. Die Daten vor und nach der Umstellung liefert der Rollout selbst.",
          "Der erste Schritt hat bereits Ergebnisse. Ein Jahr nach dem Start der neuen Einstellungen hatten andere Engineers zwei Drittel der Einstellungsseiten auf demselben Framework gebaut. Der Umzug des Posteingangs auf die neue Komponentenbibliothek verringerte den Download beim Start der App von 449 KB auf 335 KB, komprimiert.",
          "Das Löschen der alten Bibliotheken und des alten Einstellungscodes entfernte rund 250 KB komprimierten Code, mehr als ein Zehntel des App-Codes. Es war Teil einer größeren Beschleunigung: Der Download beim Start sank zwischen Mai 2025 und Dezember 2026 von 4,0 MB auf 0,6 MB. Änderungen an Schriften und Komponentenbibliotheken machten davon rund 1,6 MB aus, die Ladezeit-Arbeit des Engineerings den größten Teil des Rests.",
          "Im Lighthouse-Test des Teams vom Juli 2025 lud der Hauptinhalt des Posteingangs in 1,9 Sekunden statt in 5,4. Das kam aus dem Ladezeit-Projekt des Engineerings, zu dem auch das Ausdünnen der alten Komponentenbibliothek gehörte.",
        ],
      },
    },
  },
} satisfies typeof En.studies;

export const glossary = {
  i18n: {
    label: "Internationalisierung (i18n)",
    definition:
      "Ein Produkt so zu entwerfen und zu bauen, dass es ohne weiteren Engineering-Aufwand an andere Sprachen und Regionen angepasst werden KANN. Das Fundament, nicht die Übersetzung selbst.",
  },
  l10n: {
    label: "Lokalisierung (l10n)",
    definition:
      "Ein internationalisiertes Produkt an ein bestimmtes Locale anpassen: Text übersetzen, Formatierung anpassen und kulturelle Konventionen dieses Marktes berücksichtigen.",
  },
  globalization: {
    label: "Globalisierung",
    definition:
      "Die umfassendere Fähigkeit, über Sprachen, Währungen und Regionen hinweg gleichzeitig zu arbeiten. Internationalisierung und Lokalisierung sind die zwei Hälften, die dorthin führen.",
  },
  translation: {
    label: "Übersetzung",
    definition:
      "Geschriebenen Text so genau wie möglich von einer Sprache in eine andere übertragen.",
  },
  locale: {
    label: "Locale",
    definition:
      "Eine bestimmte Kombination aus Sprache und Region (z. B. ist fr-CA Französisch, wie es in Kanada verwendet wird). Sprachen und Länder entsprechen sich nicht eins zu eins.",
  },
} satisfies typeof En.glossary;

export const study = {
  caseStudy: "Fallstudie",
  company: "Unternehmen",
  role: "Rolle",
  timeline: "Zeitraum",
  timelineLabel: "Projektzeitraum",
  timelineRange: "{from} bis {to}",
  seeItBreak: "Sehen, wie es bricht",
  textExpansion: "Textlänge",
  wordOrder: "Wortstellung",
  formatting: "Formatierung",
  culturalElements: "Kulturelle Elemente",
  needsScripting: "(Die interaktive Version erfordert JavaScript.)",
  screensNote: "Die Produktbildschirme in dieser Fallstudie sind auf Englisch.",
  player: {
    prev: "◁ Zurück",
    next: "Weiter ▷",
    pause: "❚❚ Pause",
    play: "▷ Rundgang starten",
    restart: "↻ Neu starten",
    stop: "◻ Stopp",
    transcript: "Transkript",
    stepThrough: "Schrittweise",
    playing: "Läuft",
    paused: "Pausiert",
    complete: "Fertig",
    interactive: "Interaktiv",
    live: "{status} (Schritt {n} von {total}): {caption}",
  },
} satisfies typeof En.study;
