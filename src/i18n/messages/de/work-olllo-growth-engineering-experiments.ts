import type * as En from "../en/work-olllo-growth-engineering-experiments";

// The German text of this study. A machine translation of
// ../en/work-olllo-growth-engineering-experiments.ts.
export const growthEngineeringExperiments = {
  "growth-infrastructure-cannot-manufacture-habit":
    "Growth-Infrastruktur kann keine Gewohnheit erzeugen",
  "p-1":
    "Eine Fallstudie über das, was ich beim Versuch gelernt habe. Vier Monate Growth Engineering mit Warteliste, Umfragen, Drip-Mails, Einwilligungen und dauerhaft kostenlosen Zugängen. Was jedes Teil tun sollte, was jedes Teil tatsächlich tat und welche Lehre ich ins nächste Produkt mitnehmen würde.",
  opening: "Einstieg",
  "p-2":
    "Das hier ist der Zwilling des Post-Mortems. <a1>Das Post-Mortem</a1> erzählt die Geschichte des Verhaltens: Die Leute benannten das Problem, sagten, es sei echt, und kamen selbst ohne Bezahlschranke nicht verlässlich. Diese Fallstudie ist der Teil, in dem ich das mit Infrastruktur beheben wollte und feststellte, dass Infrastruktur nicht der Hebel ist.",
  "p-3":
    "Das ist die These in einem Satz: Growth-Infrastruktur kann keine Gewohnheit erzeugen. Ist die Gewohnheit da, verstärkt die Infrastruktur sie. Ist die Gewohnheit schwach, misst die Infrastruktur diese Schwäche mit sehr hoher Präzision. Preisexperimente sind in diesem Rahmen das sichtbare Scheitern. Das Verhalten ist das tiefere.",
  "p-4": "Ich habe eine Menge Infrastruktur gebaut.",
  "the-shape-of-the-growth-stack": "Der Aufbau des Growth-Stacks",
  "p-5": "Fünf Schichten, jede mit einer Aufgabe.",
  "list-1": [
    "<strong>Top of Funnel</strong>: eine Warteliste auf der Marketing-Website, gespeist aus LinkedIn-Posts, mit einer kurzen Umfrage, um das Interesse einzuschätzen. Nutzer in Wellen zulassen.",
    "<strong>Aktivierung</strong>: Drip-Tipps, Onboarding-Erinnerungen und Anstöße zum eigenen Fortschritt, verschickt, um die Leute an Tag zwei, drei und sieben zurückzuholen.",
    "<strong>Viralität</strong>: Empfehlungscodes mit Verlängerung für beide Seiten, im Abrechnungspfad angelegt, aber nie für Nutzer freigeschaltet.",
    "<strong>Goodwill</strong>: dauerhaft kostenlose Zugänge für frühe Nutzer, die trotz aller Ecken und Kanten dabeiblieben. Dankbarkeit als Berechtigung.",
    "<strong>Compliance</strong>: ein System für die Einwilligung in Marketing-Mails, mit Abmeldung per Token und Einstellungen pro Thema, fertig, bevor die erste Marketing-Mail verschickt wurde.",
  ],
  "p-6":
    "Darunter: eine Pipeline für Transaktionsmails (Queue → Cron → Zustellung → Telemetrie), die sich alle vier nutzerseitigen Schichten teilen. Die Einschränkungen der Plattform stehen in <a2>Solo-Architektur</a2>.",
  "p-7":
    "Das ist mehr Growth-Maschinerie, als die meisten Produkte vor dem Launch mit sich herumtragen. An manchen Stellen ist der Aufbau Absicht, an anderen war er verfrüht. Diese Fallstudie handelt davon, was was war.",
  "what-each-piece-was-actually-for": "Wofür jedes Teil wirklich da war",
  "p-8":
    "Die ehrliche Fassung, warum ich jede Schicht gebaut habe. Nichts davon war „Growth Hacking“ von der Stange. Jedes Teil hatte einen echten Grund, der damals einleuchtete.",
  "waitlist-survey": "Warteliste + Umfrage",
  "p-9":
    "Zwei Aufgaben auf einmal: den Namen <em>olllo</em> über LinkedIn-Marketing bekannt machen und steuern, wie schnell die Leute in die Beta kamen. Ich wollte Nutzer in Wellen zulassen, denn wenn es ein Problem gab (einen Bug, ein zu dünnes Feature, eine raue Stelle im Onboarding), sollte es lieber zwanzig Nutzer treffen als zweihundert. Die Warteliste war ebenso sehr Sicherheitsmechanismus wie Marketing.",
  "p-10":
    "Die Umfrage auf der Warteliste ersetzte eine frühere Lösung mit Typeform. In der App landeten die Antworten in derselben Datenbank wie die übrigen Nutzerdaten, sodass ich „was jemand in der Umfrage gesagt hat“ mit dem abgleichen konnte, „was er nach der Zulassung wirklich getan hat“.",
  "free-forever-grants": "Dauerhaft kostenlose Zugänge",
  "p-11":
    "Kein Preisexperiment. Ein Dankeschön an die frühen Nutzer, die Feedback gaben, unbekannte technische Probleme ans Licht brachten und trotz aller Ecken und Kanten dabeiblieben. Das System der kostenlosen Zugänge war bewusste Dankbarkeit, festgeschrieben als Berechtigung, die auch dann bestehen bleiben sollte, wenn ich das Produkt abschalte.",
  "drip-tips-onboarding-reminders": "Drip-Tipps + Onboarding-Erinnerungen",
  "p-12":
    "Feiern und weitermachen. Jeder Tipp knüpfte an einen Fortschritt an, den der Nutzer gemacht hatte, mit einem Grund zurückzukommen und einer Erinnerung daran, warum der nächste Schritt zählte. Kein aggressives Zurückholen, keine künstliche Dringlichkeit. Eher das, was ich von Hand geschrieben hätte, wenn ich jedem Beta-Nutzer einzeln gemailt hätte.",
  "marketing-email-consent": "Einwilligung für Marketing-Mails",
  "p-13":
    "Compliance vom ersten Tag an. Abmeldelinks mit Token, signiert per JWT, Einstellungen pro Thema, ein Prüfprotokoll aller Einwilligungen. Ich habe das gebaut, bevor die erste Marketing-Mail verschickt wurde, weil ich nie in die Lage kommen wollte, Compliance nachzurüsten, wenn eine Kampagne schon draußen ist.",
  "what-the-data-actually-showed": "Was die Daten wirklich zeigten",
  "p-14": "Die Infrastruktur funktionierte. Die Kennzahlen nicht.",
  "p-15":
    "Der Top of Funnel füllte sich, wie es Wartelisten über LinkedIn meistens tun, tröpfchenweise:",
  "table-1": {
    caption: "Was die Daten wirklich zeigten: Top of Funnel",
    header: ["Top of Funnel", "Anzahl"],
    rows: [
      ["Anmeldungen zur Warteliste", "30"],
      ["Ausgefüllte Umfragen", "14"],
    ],
  },
  "p-16":
    "Die dreißig auf der Warteliste teilte ich in zwei Kohorten auf, um etwas über die Bezahlschranke zu lernen. Zehn bekamen ein Konto ohne Zahlungsschritt. Zwanzig bekamen den Weg über ein Stripe-Abo, das vorab eine Kreditkarte verlangte, im Tausch gegen den Beta-Tarif: 60 Tage kostenlos testen, dann 48 $/Jahr (50 % Rabatt auf den regulären Preis von 96 $/Jahr), mit zwei zusätzlichen kostenlosen Monaten im Jahresabo.",
  "table-2": {
    caption: "Was die Daten wirklich zeigten: Aktivierung",
    header: ["Aktivierung", "Kohorte A: ohne Zahlung (n=10)", "Kohorte B: Stripe-Schranke (n=20)"],
    rows: [
      ["Konto angelegt", "9", "2"],
      ["Onboarding abgeschlossen", "5", "0"],
      ["Aktiv nach 1 Monat (4+ wöchentliche Einträge)", "3", "0"],
      ["Zahlende Nutzer", "entfällt", "0"],
    ],
  },
  "p-17": "Zwei Lesarten liegen übereinander.",
  "p-18":
    "Die Kreditkarten-Schranke war eine harte Wand. Achtzehn von zwanzig Nutzern richteten ihr Konto nie fertig ein, und die zwei, die es taten, scheiterten am Onboarding. Das Angebot war großzügig (60 Tage kostenlos testen, 48 $/Jahr mit 50 % Rabatt auf den regulären Preis, zwei weitere Monate kostenlos im Jahresabo), und es spielte keine Rolle. Wer nach einer Kreditkarte fragt, bevor jemand irgendetwas im Produkt getan hat, verlangt eine Festlegung, für die es noch keinen Grund gibt.",
  "figure-1": {
    alt: "Funnel für Kohorte B, 20 Leute mit Kartenabfrage: 2 legten ein Konto an, niemand schloss die Einrichtung ab.",
    description:
      "Funnel von Kohorte B: 20 von der Warteliste eingeladen, mit einem Stripe-Abo, das vorab eine Kreditkarte verlangt, im Tausch gegen den Beta-Tarif (48 $/Jahr mit 50 % Rabatt auf den regulären Preis, 60 Tage kostenlos testen, zwei weitere Monate kostenlos im Jahresabo). 2 von 20 legten ein Konto an, 18 brachen an der Kartenabfrage ab. 0 schlossen das Onboarding ab. 0 waren nach einem Monat aktiv.",
  },
  "p-19":
    "Die kostenlose Kohorte brachte das tiefere Signal ans Licht. Auch ohne die Hürde der Zahlung wurde der Funnel enger: Die Hälfte ging beim Onboarding verloren, sieben von zehn hielten in Woche vier nichts mehr fest. Bei den meisten aus der Kohorte, die das Problem am klarsten formuliert hatte, bildete sich die Gewohnheit des täglichen Festhaltens nicht. Mit demselben Bild leben Fitness-Apps und Abnehm-Apps: Menschen, die das Ziel richtig benennen und nicht verlässlich kommen, um die Arbeit zu tun. Auf dieses Signal stützt sich <a3>das Post-Mortem</a3>.",
  "figure-2": {
    alt: "Funnel für Kohorte A, 10 Leute kostenlos eingeladen: 9 Konten, 5 eingerichtet, 3 nach einem Monat aktiv.",
    description:
      "Funnel von Kohorte A: 10 von der Warteliste eingeladen, ohne Karte. 9 von 10 legten ein Konto an, 5 von 10 schlossen das Onboarding ab, 3 von 10 waren nach einem Monat aktiv, mit wiederholten Einträgen in vier Wochen.",
    caption:
      "Kohorte A. Auch ohne die Hürde der Zahlung wurde der Funnel enger: 9 von 10 legten ein Konto an, 5 von 10 schlossen das Onboarding ab, 3 von 10 hielten in Woche vier noch jede Woche etwas fest. Selbst kostenlos bildete sich die Gewohnheit bei den meisten aus der Kohorte nicht, die das Problem am klarsten benannt hatte.",
  },
  "p-20":
    "Schicht für Schicht zeigt sich dasselbe Muster überall dort, wo die Infrastruktur die Arbeit übernehmen sollte:",
  "figure-3": {
    alt: "Tabelle der Growth-Schichten: wofür jede da war und was sie tat.",
    description:
      "Eine Übersichtstabelle, Schicht für Schicht. Warteliste: Anmeldungen kamen an, wurden eingereiht und in Wellen zugelassen, aber von den Zugelassenen wurde fast niemand zum zahlenden Nutzer. Umfrage: Die Antworten landeten in derselben Datenbank wie die Nutzerdaten, aber „was sie sagten“ sagte selten voraus, „was sie taten“. Drip-Tipps: Öffnungsraten im normalen Bereich, Klicks gab es, aber aus geöffneten Mails wurden keine wiederkehrenden Besuche. Empfehlungen: Codes erzeugt, Verlängerungen für beide Seiten gutgeschrieben, aber wenige Codes wurden je verschickt und noch weniger eingelöst. Kostenlose Zugänge: dauerhaft kostenlose Berechtigungen vergeben und beibehalten, aber wer eine bekam, brachte keine weiteren Nutzer mit.",
    caption:
      "Jede Schicht funktionierte. Und keine Schicht lieferte das Ergebnis, für das sie gebaut war.",
  },
  "p-21":
    "Die Instrumentierung legt den Schluss klar offen, und genau das soll gute Instrumentierung tun. Der Growth-Stack hat seine Aufgabe erfüllt. Seine Aufgabe war zu messen, und der Messwert war nicht der, den ich mir gewünscht hatte.",
  "the-order-of-operations-was-wrong": "Die Reihenfolge war falsch",
  "p-22":
    "In welcher Reihenfolge ich ausgeliefert habe: Das ist der Teil dieser Fallstudie, den ich ändern würde, wenn ich es noch einmal täte.",
  "p-23": "Die Features kamen in der zweiten Projekthälfte ungefähr in dieser Reihenfolge heraus:",
  "list-2": [
    "Ende Januar: Empfehlungen im Stripe-Abrechnungsfeature angelegt (nie in Betrieb genommen)",
    "Ende Januar: System für die Einwilligung in Marketing-Mails",
    "Anfang Februar: Drip-Tipps + Erinnerungsmails zum Onboarding",
    "Ende März: Migration der dauerhaft kostenlosen Zugänge",
    "Ende März: Wartelisten-Umfrage in der App, als Ersatz für das frühere Typeform",
  ],
  "p-24":
    "Halten Sie diese Liste neben das, was jedes Teil tun soll, und die Umkehrung wird sichtbar. Ich habe früh das Gerüst für Viralität (Empfehlungen) und Compliance (Einwilligung) gebaut, dann die Aktivierung (Drip-Mails, Erinnerungen), und die Wartelisten-Umfrage kam fast am Ende. Das Teil, das zuerst hätte kommen müssen, um mir zu sagen, ob ich den Rest bauen soll, kam zuletzt.",
  "p-25":
    "Die Reihenfolge spiegelt, was in jedem Moment leicht zu bauen war, nicht, was die Nachfrage am schnellsten geprüft hätte. Empfehlungen waren eine natürliche Erweiterung der Arbeit an der Stripe-Abrechnung, also kamen sie mit der Abrechnung. Compliance war ein sauberes, in sich geschlossenes Projekt. Drip-Mails brauchten Inhalte und eine Infrastruktur für die Planung, deren Aufbau länger dauerte. Die Wartelisten-Umfrage kam spät, weil die Typeform-Version gut genug war, um die Migration aufzuschieben.",
  "p-26":
    "Mit mehr Disziplin hätte ich mit der Aktivierung angefangen. Wenn neue Nutzer an Tag zwei nicht zurückkamen, würde keine der anderen Schichten helfen.",
  "figure-4": {
    alt: "Zwei Zeitachsen: in welcher Reihenfolge die Growth-Arbeit ausgeliefert wurde und in welcher sie es hätte sollen.",
    description:
      "Zwei Zeitachsen übereinander. „Was ich ausgeliefert habe“: Ende Jan. Viralität (Empfehlungen, in Stripe eingebaut), Ende Jan. Compliance (Marketing-Einwilligung, Abmeldung per JWT), Anfang Feb. Aktivierung (Drip-Tipps + Onboarding-Anstöße), Ende März Goodwill (dauerhaft kostenlos für frühe Nutzer), Ende März Funnel (Wartelisten-Umfrage ersetzt Typeform). „Was ich nächstes Mal ausliefern würde“: Woche 1 Aktivierung (Drip-Mails + Erinnerungen), Woche 2 Top of Funnel (Warteliste + Umfrage), Woche 4 Compliance (vor dem ersten Versand), Woche 6 Viralität (wenn die Kurve nach oben zeigt), Woche 8 Goodwill (für frühe Nutzer).",
    caption:
      "Was ich ausgeliefert habe, und was ich nächstes Mal ausliefern würde. In der Reihenfolge fürs nächste Mal kommt die Aktivierung zuerst; Viralität verdient sich ihren Platz erst, wenn die Kurve ohne Hilfe nach oben zeigt.",
  },
  "what-i-would-do-differently": "Was ich anders machen würde",
  "p-27":
    "Wenn ich das nächste Mal ein solches Produkt baue, investiere ich erst dann in Infrastruktur fürs Skalieren, wenn ich selbst und aus der Nähe geprüft habe, dass das Produkt den Nutzern gibt, was sie brauchen, und dass die ersten Nutzer es ohne meine Hilfe weiterempfehlen.",
  "p-28": "Konkret heißt das:",
  "list-3": [
    "Die ersten zehn oder zwanzig Nutzer von Hand durch das Produkt führen und jeden einzeln aus der Nähe beobachten, bevor ein Drip-System gebaut wird",
    "Mit dieser persönlichen Zuwendung die Nutzung Woche für Woche steigern, bis die Kurve nach oben zeigt, ohne dass ich nachhelfe",
    "Erst dann in die Maschinerie fürs Skalieren investieren (Drip-Mails, Wartelisten, Umfragen und, wenn die Kurve nach oben zeigt, Viralität), mit der ich einen Schritt zurücktreten könnte",
  ],
  "p-29":
    "Growth-Infrastruktur ist ein Multiplikator. Auf null Nachfrage angewendet, ergibt sie null Wachstum; auf ein echtes Signal angewendet, summiert sich die Wirkung. Mein Fehler war, nach dem Multiplikator zu greifen, bevor das Signal da war.",
  "p-30":
    "Die klarste Fassung dieser Lehre, die ich jedem geben würde, der selbst gründet und mich danach fragt: <strong>Zuerst mit Menschen messen, dann mit Instrumenten.</strong> Fünfzehn Minuten Gespräch mit jedem aus der ersten Kohorte sagen Ihnen in einer Woche mehr als ein Drip-System in drei Monaten. Die Instrumentierung hat ihren Platz, aber nicht vor den Gesprächen.",
  "what-i-would-defend": "Was ich verteidigen würde",
  "p-31": "Den Instinkt, mit Compliance anzufangen.",
  "p-32":
    "Die meisten Produkte bauen das Marketingsystem, fahren eine Kampagne und schrauben die Einwilligungsverwaltung erst an, wenn die rechtliche Pflicht auffällt oder sich ein Nutzer beschwert. Ich habe das Einwilligungssystem vor dem Kampagnensystem gebaut, mit Abmeldung per Token und Einstellungen pro Thema ab der ersten Marketing-Mail, die ich je verschickt habe. Dank des Prüfprotokolls konnte ich für alle Abonnenten belegen, wann sie zugestimmt hatten und wozu.",
  "p-33":
    "Diese Arbeit war für Nutzer unsichtbar (und genau so soll Compliance-Arbeit sein) und hätte mir ein schweres Problem erspart, wäre olllo je so groß geworden, dass die ersten Betroffenenanfragen eingetroffen wären. Sie war vorab auch billig zu machen und nachträglich teuer. Den Instinkt, Compliance zu bauen, bevor man sie braucht, würde ich in jedes künftige Produkt mitnehmen.",
  "figure-5": {
    alt: "Drei Bausteine für Einwilligung und Compliance, die vom ersten Tag an da waren.",
    description:
      "Drei Bausteine, vom ersten Tag an da. Per JWT signierte Abmeldelinks, deren URL ein Token pro Empfänger und Thema enthält: ein Klick, ein überprüfbarer Widerruf, kein Login, keine IDs im Klartext. Marketing Preference macht Themen zu eigenständigen Einheiten, sodass ein Nutzer in derselben Zeile Produkttipps zustimmen und Newsletter ablehnen kann. Marketing Consent Event zeichnet jede Änderung als unveränderliches, nur anfügbares Ereignis mit Zeitstempel und Urheber auf.",
    caption:
      "Die drei Compliance-Bausteine, die da waren, bevor die erste Marketing-Mail verschickt wurde. Jeder war am ersten Tag billig zu bauen und später teuer nachzurüsten.",
  },
  "the-honest-takeaway": "Das ehrliche Fazit",
  "p-34":
    "Growth-Infrastruktur misst und verstärkt. Die Gewohnheit darunter erzeugt sie nicht. Wer solo baut, ist versucht, das Bauen von Growth-Maschinerie mit Wachsen zu verwechseln, weil die Maschinerie greifbar und sichtbar ist, die Gewohnheit darunter dagegen abstrakt und unbequem.",
  "figure-6": {
    alt: "Zwei Gleichungen: Wachstum ist Signal mal Infrastruktur, und null Signal ergibt null.",
    description:
      "Zwei Gleichungen nebeneinander. Links, „was ich hatte“: Signal (keins, 0) × Infrastruktur (5) = Wachstum (keins, 0), beschriftet mit „schwache Nachfrage × fünf Schichten Infrastruktur = schwaches Signal, präzise instrumentiert.“ Rechts, „wofür Infrastruktur da ist“: Signal (4) × Infrastruktur (5) = Wachstum (20), beschriftet mit „echte Nachfrage × dieselben fünf Schichten = Wirkung, die sich summiert. Drip-Mails holen Menschen zurück. Empfehlungen erreichen neue. Goodwill hält sie.“ Darunter: „Zuerst mit Menschen messen, dann mit Instrumenten.“",
    caption:
      "Wachstum = Signal × Infrastruktur. Fünf Schichten mal null ergibt immer noch null, präzise instrumentiert.",
  },
  "p-35":
    "Ich habe diese Versuchung gespürt. Jede ausgelieferte Drip-Mail fühlte sich wie Fortschritt an. Jeder Empfehlungsmechanismus fühlte sich wie Traktion an. Jede Antwort auf die Umfrage fühlte sich wie ein Signal an. Nichts davon war falsch, und nichts davon war der Engpass.",
  "p-36":
    "Der Engpass lag weiter vorn. Was dort lag und was es mich gelehrt hat, steht im Post-Mortem. Diese Fallstudie zeigt die Instrumentierung, die den Schluss ans Licht brachte. Ohne den Growth-Stack hätte ich länger gebraucht, um das Nachfragesignal richtig zu lesen. Mit dem Growth-Stack war das Bild eindeutig, und die Entscheidung aufzuhören fiel leichter.",
  "p-37": "Das ist etwas wert. Nur nicht das, wofür ich den Stack gebaut habe.",
} satisfies typeof En.growthEngineeringExperiments;
