import type * as En from "../en/work-ascent-design-system";

// The German text of this study. A machine translation of ../en/work-ascent-design-system.ts.
export const ascentDesignSystem = {
  "the-problem": "Das Problem",
  "p-1":
    "2021 lief das Produkt auf zwei Frontend-Frameworks, ohne QA-Umgebung und ohne Versionierung. Das alte Figma-Kit passte nicht zu den React-Komponenten, also überschrieben Engineers die Komponenten, damit sie den Entwürfen entsprachen. Dazu kamen 93 alte Seiten, die noch in React neu gebaut werden mussten.",
  "p-2":
    "Der Code war das kleinere Problem. Die Produktteams fürchteten, dass Änderungen am Designsystem ihre Kennzahlen verschieben würden, und wollten ihre Bereiche deshalb nicht modernisieren lassen. Ich ging auf Zuhörtour, kam mit 84 Erkenntnissen zurück und brachte die Bestandsaufnahme und die Strategie zum CEO. Vor uns lag die Aufgabe, zu ändern, wie eine Organisation baut, mit einer Komponentenbibliothek als Teil davon.",
  "what-i-decided": "Was ich entschieden habe",
  "p-3":
    "<strong>Formularelemente zuerst.</strong> Buttons, Eingabefelder und Auswahlfelder waren im Design wie im Engineering uneinheitlich. Dort anzufangen hieß, dass der sichtbare Erfolg länger auf sich warten ließ.",
  "p-4":
    "<strong>Erst die Umstellung abschließen, dann das Redesign.</strong> Mein Team übernahm 54 der rund 90 alten Seiten, in Produktbereichen, für die kein Designteam zuständig war. Die Design-Sprints, die den Look des Produkts modernisieren sollten, verschob ich, weil die unfertige Umstellung das Rebranding blockierte.",
  "p-5":
    "<strong>Nein zu einer eigens entwickelten Dokumentationsseite.</strong> Bis August 2022 hatten nur 1 % bis 8 % des Designteams die Richtlinien in unserem Wiki je aufgerufen. Vorgeschlagen wurde eine eigens entwickelte Seite, und die Kriterien dafür hatte ich vorab festgelegt: machbar, skalierbar und im Einklang mit der Strategie. Bis Januar 2023 hatte sie eine von sechs Freigaben, also stoppte ich das Vorhaben. Stattdessen baute ich die Seite auf Zeroheight, die erste Version in einer Woche, die vollständige Seite in zwei. Wir verzichteten auf eine eigene Seite. Der Ersatz war auch nach meinem Weggang noch in Gebrauch.",
  "how-i-counted": "Wie ich gezählt habe",
  "p-6":
    "Für den Einsatz eines Designsystems ist schnell ein Ziel gesetzt, zählen lässt er sich nur schwer. Ich habe ihn in zwei Jahren auf mehrere Arten gezählt, und jede Zählung war unvollständig.",
  "table-1": {
    caption: "Wie ich gezählt habe",
    header: ["Zählung", "Wann", "Was sie erfasste", "Was sie zeigte"],
    rows: [
      [
        "Readiness-Audit",
        "Februar 2023",
        "Komponenten auf 90 Seiten",
        "20 % stammten aus dem System",
      ],
      [
        "Formularkomponenten",
        "Juli 2023",
        "Rund 2.700 alte Formularkomponenten",
        "2.203 ersetzt, also 81 %",
      ],
      [
        "Audit-Board",
        "Dezember 2023",
        "Jeder geprüfte Bildschirm in neun Produktbereichen",
        "Wo noch die alten Komponenten saßen",
      ],
    ],
  },
  "p-7":
    "Diese Zeilen lassen sich nicht als Trend lesen. Sie erfassen Verschiedenes und zählen auf verschiedene Weise. Deshalb stehen die 81 % nie ohne ihre Bezugsgröße da: Sie sind ein Anteil an den Formularkomponenten und sagen nichts über den Rest des Produkts. Keine Zählung erfasste das ganze Produkt, und keine erreichte 90 %.",
  "the-result": "Das Ergebnis",
  "p-8":
    "Bis April 2024 hatte das System mehr als 50 neue Komponenten. Bis Juli 2023 hatte es 379 Seiten an Richtlinien. 2024 habe ich selbst eine Bibliothek mit rund 1.000 Design-Tokens gebaut. Die Teams dahinter kamen auf 17 Neueinstellungen, während die Designorganisation von 12 auf 80 Personen wuchs.",
  "p-9":
    "Die Werkzeuge setzten sich durch. Unser Figma-Plugin wurde 2023 für finale Mockups verpflichtend. In einer Umfrage vom Januar 2024 nutzten es 14 der 20 Personen, die damit arbeiteten, jeden Tag.",
  "p-10":
    "Anderes blieb hinter den Erwartungen zurück. Alte Datentabellen waren noch fast zwei Jahre im Einsatz, nachdem wir sie für veraltet erklärt hatten, und das blockierte ein React-Upgrade. Als ich im Januar 2025 ging, waren heller und dunkler Modus nur hinter einem internen Flag im Produkt angekommen.",
  "p-11":
    "Dieselbe Idee sehen Sie auf dieser Website in Aktion. Schalten Sie unter „Einstellen“ den Inspektor ein, und eine Komponente nennt ihren Namen und die Tokens, die sie verwendet. Wechseln Sie das Design, und diese Tokens ändern sich gemeinsam.",
  "what-i-would-do-next-time": "Fürs nächste Mal",
  "p-12":
    "Einmal festlegen, was als Einsatz des Systems zählt, bevor ein Ziel gesetzt wird, und ihn nach festem Zeitplan im ganzen Produkt auf dieselbe Weise messen. Und mit der Angst anfangen. Die Teams sorgten sich, dass eine geänderte Komponente oder ein leicht überarbeiteter Bildschirm ihre Kennzahlen verschieben würde. Ich würde die Leitung von Design und Produktmanagement bitten, ihren Leuten vom ersten Tag an darüber hinwegzuhelfen. Diese Angst hat das System weit stärker gebremst, als es die Komponentenbibliothek tat.",
} satisfies typeof En.ascentDesignSystem;
