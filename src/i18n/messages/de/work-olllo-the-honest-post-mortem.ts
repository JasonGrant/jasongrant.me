import type * as En from "../en/work-olllo-the-honest-post-mortem";

// The German text of this study. A machine translation of
// ../en/work-olllo-the-honest-post-mortem.ts.
export const theHonestPostMortem = {
  "i-shipped-a-real-problem-and-nobody-showed-up":
    "Echtes Problem, ausgeliefertes Produkt, und niemand kam",
  "p-1":
    "Ein Post-Mortem zu olllo, einem Tool für Leistungsbeurteilungen und das Festhalten von Erfolgen, das ich in vier Monaten solo gebaut und im März 2026 eingestellt habe.",
  "figure-1": {
    alt: "Liniendiagramm: Die Retention von Kohorte A fällt Woche für Woche.",
    description:
      "Retention-Kurve von Kohorte A. Woche null beginnt bei 90 %, fällt bis Woche eins auf 50 % (ein Absturz um 40 Punkte, in Korallenrot markiert), dann 40 % in Woche zwei, 30 % in Woche drei und ein flacher Ausläufer bei 30 % (drei von zehn) bis Woche vier.",
  },
  opening: "Einstieg",
  "p-2":
    "Die Leute sagten mir, es sei ein echtes Problem. In jedem Gespräch. Leistungsbeurteilungen, die willkürlich wirkten. 1:1-Gespräche, die nichts zutage brachten. Die Panik um 9 Uhr abends, wenn am nächsten Tag die Selbstbeurteilung fällig ist und man sechs Monate Arbeit rekonstruieren muss.",
  "p-3":
    "Ich habe olllo gebaut, um das zu lösen. Es funktioniert. Wer es ausprobiert hat, sagt, dass es funktioniert. Selbst ohne Bezahlschranke kam fast niemand, um es regelmäßig zu nutzen.",
  "p-4":
    "An dieser Stelle der Fallstudie sollte ich eine saubere Antwort auf das Warum haben. Habe ich nicht. Was ich habe: eine Reihe von Signalen, die ich richtig gelesen habe, eine Reihe, die ich wegerklärt habe, und eine Entscheidung vom März 2026, mit dem Bauen aufzuhören und stattdessen aufzuschreiben, was ich gelernt habe.",
  "p-5":
    "Am ehesten vergleichbar ist die Fitness- oder Abnehm-App. Die Leute formulieren das Ziel klar. Sie erklären Ihnen mit Nachdruck, dass Gesundheit wichtig ist. Sie melden sich an. Aber sie kommen nicht, um die Arbeit zu tun, jedenfalls nicht in Zahlen, die ein Geschäft tragen. olllo gehörte in diese Kategorie, und die Signale standen in den Daten, bevor ich mir erlaubte, sie zu lesen.",
  "the-bet": "Die Wette",
  "p-6":
    "Die Hypothese war einfach. Wer sich nicht an seine Arbeit erinnert, kann nicht für sie eintreten, und die Karriere wächst langsamer, als der Einsatz es verdient. Das Skript, das ich für das erste YouTube-Video geschrieben habe, begründet das sauber: Es benennt den Recency-Bias, es zitiert Kahneman, es beschreibt das Problem als Frage des Gedächtnisses statt der Motivation. Ich habe es geglaubt, als ich es schrieb. Ich glaube es immer noch.",
  "p-7":
    "Die Wette auf die Nutzer: Tägliches Festhalten mit wenig Aufwand, gestützt durch wöchentliche Reflexion und vierteljährliche Zusammenfassungen, würde sich zu einer Akte summieren, die Beurteilungen, 1:1-Gespräche und Gehaltsgespräche deutlich weniger stressig macht.",
  "p-8":
    "Die geschäftliche Wette war enger: dass genug Menschen dieses Problem so stark spüren, dass sie im Jahresabo rund 8 $/Monat zahlen (96 $/Jahr vor dem Beta-Rabatt), für ein Tool, das die improvisierte Notiz-App oder das Google Doc ersetzt, mit dem sie ohnehin schon nicht zurechtkamen.",
  "p-9":
    "Die erste Wette lag beim Problem richtig und beim Verhalten falsch. Tägliches Festhalten summiert sich nur, wenn man täglich dabei ist, und die Retention von Kohorte A sagt: Meistens ist man es nicht. Die zweite Wette hing an der ersten, und beide gingen gemeinsam verloren.",
  "what-i-built": "Was ich gebaut habe",
  "p-10":
    "Vier Monate Solo-Arbeit. Alle Details zur Architektur stehen in <a1>Solo-Architektur</a1>; die Kurzfassung:",
  "list-1": [
    "Eine Web-App auf Next.js 16 mit Onboarding, Reflexionen, Zielen und dem Festhalten von Erfolgen",
    "Eine mobile App in React Native mit Sprachaufnahme, die Audio transkribiert und daraus strukturierte Einträge im STAR-Format zieht",
    "Eine PWA für die Oberfläche dazwischen",
    "Ein Reflexionsablauf mit mehreren Agenten, der Claude Sonnet und Haiku in gestuften Aufrufen nutzt",
    "Infrastruktur, die sich die meisten Solo-Produkte sparen: Rate Limiting, Feature-Flags, E-Mail-Authentifizierung, Einwilligungsverwaltung, Empfehlungsschleifen, Warteliste, dauerhaft kostenlose Zugänge (die ganze Geschichte des Growth-Stacks steht in <a2>Growth Engineering</a2>)",
  ],
  "p-11":
    "38 nummerierte Feature-Branches ausgeliefert, jeder abgesichert durch einen Speckit-Workflow, der vor der Umsetzung eine Spezifikation, Klärungen, einen Plan, Aufgaben und einen Analyselauf verlangte. Die Geschichte der Disziplin steht in <a3>Kultur als Code</a3>.",
  "p-12": "Das Ding funktionierte. Das steht außer Frage.",
  "what-14-people-said-they-wanted": "14 Menschen sagen, was sie wollen",
  "p-13":
    "Auf der Warteliste standen 30 Menschen. Vierzehn füllten die Umfrage aus, und das Muster in den Antworten war so einheitlich, dass ich mehr daraus hätte lesen müssen, als ich es tat.",
  "p-14":
    "Am häufigsten antworteten Senior Individual Contributors aus Großunternehmen: Engineers und Designer auf Staff-Level, dazu eine Gruppe von Menschen im beruflichen Umbruch. Zwei Drittel hatten über LinkedIn oder eine direkte Empfehlung von olllo gehört; fast niemand kam über eine Suche oder einen Content-Kanal, den ich nicht selbst angestoßen hatte.",
  "p-15":
    "Das Problem, das sie nannten, war echt und klar formuliert: Leistungsbeurteilungen, Vorstellungsgespräche und der Lebenslauf, die Wochenplanung und der wiederkehrende Impostor-Moment „Woran habe ich eigentlich gearbeitet?“. Sechs Befragte nannten ausdrücklich Beurteilungen. Sieben nannten Vorstellungsgespräche. Über alle Karrierestufen hinweg blieb das Bild gleich.",
  "p-16":
    "Gebaut haben wollten sie, so sagten sie, ein sauberes Verzeichnis ihrer Erfolge, das sie später durchsuchen können, eine Karrieregeschichte, die für eine Beförderung taugt, und wöchentliche Reflexionsfragen, die Muster sichtbar machen. Das Verfolgen von Zielen und ein „Erfolg festhalten“ in dreißig Sekunden wurden beide hoch bewertet. Bei den vier abgefragten Features stach keines heraus: Die Befragten wollten das Ganze, nicht ein Stück davon.",
  "p-17":
    "Was sie nach eigener Aussage abhalten würde: Um diesen Abschnitt dreht sich das Post-Mortem. Die größten Hürden, der Reihe nach: <em>zu viel Aufwand, Dinge festzuhalten</em>, <em>ich will nicht noch ein Tool pflegen</em>, <em>ich weiß nicht, was ich schreiben soll</em>, <em>ich würde nicht daran denken wiederzukommen</em>. Dazwischen vereinzelt Bedenken zum Datenschutz. <strong>Der Preis gehörte nicht zu den größten Hürden. Gewohnheit und Trägheit schon.</strong> Das hätte bei mir lauter ankommen müssen, als es ankam.",
  "figure-2": {
    alt: "Balkendiagramm der sieben Hürden, die in der Umfrage genannt wurden.",
    description:
      "Horizontales Balkendiagramm der sieben Hürden aus der Umfrage, markiert als GEWOHNHEIT, SONSTIGES oder PREIS. Zu viel Aufwand, Dinge festzuhalten: 10 von 14 (GEWOHNHEIT). Ich will nicht noch ein Tool pflegen: 8 von 14 (GEWOHNHEIT). Ich weiß nicht, was ich schreiben soll: 7 von 14 (GEWOHNHEIT). Ich würde nicht daran denken wiederzukommen: 7 von 14 (GEWOHNHEIT). Bedenken zum Datenschutz: 4 von 14 (SONSTIGES). Nicht sicher, ob ich der KI vertrauen würde: 3 von 14 (SONSTIGES). Preis: 2 von 14 (PREIS). Darunter drei Hinweiskarten: Die vier größten Hürden betreffen alle die Gewohnheit (keine die Kosten), der Preis lag auf dem letzten von sieben Plätzen (ohne Bezahlschranke änderte sich die Form der Kurve nicht), und das Muster liest sich als Vitamin, nicht als Schmerzmittel: Die Menschen formulierten das Problem, aber nicht die Bereitschaft, die Arbeit zu tun.",
  },
  "p-18":
    "Die Antworten auf die Zauberstab-Frage, sinngemäß: <em>„Einen Karriereweg finden und mich auf Erfolg vorbereiten.“ „Mich bei der Stange halten: Zu oft verläuft das, woran ich arbeiten will, im Sand.“ „Mich dazu drängen, die Gewohnheit zu entwickeln.“ „Mir helfen, meine Energie auf die größte Wirkung zu richten, für mich, nicht für mein Unternehmen.“</em> Zusammen gelesen beschreiben diese Wünsche eher ein Coaching-Produkt als ein Tracking-Produkt. olllo war ein Tracking-Produkt.",
  "p-19":
    "Die Umfrage ergab ein klares, nützliches Bild. Die Feature-Prioritäten waren sichtbar. Das Signal, wie viel Einsatz die Leute bringen würden, auch, und es war schwächer, als ich mir damals eingestand.",
  "the-signals-i-saw-clearly": "Signale, die ich klar sah",
  "p-20": "Die Zahlen, Stand März 2026:",
  "figure-3": {
    alt: "Funnel: 30 Anmeldungen zur Warteliste, 14 Umfragen, 11 Konten, 5 mit abgeschlossenem Onboarding, 3 aktiv, niemand zahlt.",
    description:
      "Funnel beider Kohorten zusammen, in sechs Schritten. Schritt eins, Anmeldungen zur Warteliste: 30 von 30 (Top of Funnel). Schritt zwei, ausgefüllte Umfragen: 14 von 30 (47 % geblieben). Schritt drei, Konto angelegt: 11 von 30 (37 % geblieben). Schritt vier, Onboarding abgeschlossen: 5 von 30 (45 % geblieben). Schritt fünf, aktiv in Woche vier: 3 von 30 (60 % geblieben). Schritt sechs, zahlende Nutzer: 0 von 30 (0 % geblieben). Drei Hinweiskarten darunter ordnen den Funnel ein: Top of Funnel 30 zu 14 (stark, aus dem persönlichen Netzwerk), Aktivierung 11 zu 5 (die Hälfte der Konten kam nie beim Nutzen an) und Gewohnheit 5 zu 3 (sieben von zehn hielten in Woche vier nichts mehr fest).",
  },
  "table-1": {
    caption: "Signale, die ich klar sah",
    header: ["Kennzahl", "Wert"],
    rows: [
      ["Anmeldungen zur Warteliste", "30"],
      ["Ausgefüllte Umfragen", "14 (47 %)"],
      [
        "Kohorte A, eingeladen (ohne Zahlung, n=10): Konto angelegt → Onboarding abgeschlossen → aktiv nach 1 Monat",
        "9 / 5 / 3",
      ],
      [
        "Kohorte B, eingeladen (Stripe-Schranke, n=20): Konto angelegt → Onboarding abgeschlossen → aktiv nach 1 Monat",
        "2 / 0 / 0",
      ],
      ["Zahlende Nutzer", "0"],
    ],
  },
  "figure-4": {
    alt: "Zwei Funnels nebeneinander: die kostenlose Kohorte und die Kohorte, die nach einer Karte gefragt wurde.",
    description:
      "Die Funnels der Kohorten nebeneinander. Links Kohorte A (ohne Bezahlschranke, n=10): eingeladen 10, Konto angelegt 9, Onboarding abgeschlossen 5, nach einem Monat aktiv 3, zahlend 0. Rechts Kohorte B (Stripe-Schranke, Beta für 48 $/Jahr, n=20): eingeladen 20, Konto angelegt 2, Onboarding abgeschlossen 0, nach einem Monat aktiv 0, zahlend 0. Die Karte in der Fußzeile ordnet das ein: 90 % Absprung am Kreditkartenfeld in Kohorte B, 70 % Absprung bis Woche vier in Kohorte A. Der Preis war das sichtbare Scheitern. Die fehlende Verbindlichkeit war das tiefere.",
  },
  "p-21":
    "Die Aufteilung in Kohorten war das natürliche Experiment, und der Funnel von Kohorte B ist die lesbare Antwort auf „Zahlen Leute dafür?“: Achtzehn von zwanzig Nutzern brachen am Kreditkartenfeld ab, und die zwei, die eine Karte eingaben, schlossen das Onboarding nie ab. <a4>Growth Engineering</a4> beschreibt Aufbau und Instrumentierung der Kohorten im Detail. Was für das Post-Mortem zählt: Selbst ohne Bezahlschranke schloss die Hälfte von Kohorte A das Onboarding ab, und drei von zehn hielten einen Monat später noch jede Woche etwas fest. Diese Zahl ist ein echtes Product-Fit-Signal in einer winzigen Stichprobe und keine Zahl, auf der irgendein Produkt ein Geschäft aufbauen kann.",
  "figure-5": {
    alt: "Die Preiskarte der Beta neben Notizen dazu, worauf sich die Leute damit einlassen sollten.",
    description:
      "Komposition in zwei Spalten. Links die Starter-Preiskarte der Beta: „Alles, was Sie brauchen, um Ihre Karriere festzuhalten und voranzubringen.“ 96 $/Jahr durchgestrichen, 48 $/Jahr als Beta-Preis. 60 Tage kostenlos testen, 50 % Rabatt für 12 Monate, 2 Monate kostenlos im Jahresabo. Feature-Liste: unbegrenzt viele Erfolge, Verfolgen von Karrierezielen, wöchentliche KI-gestützte Reflexionen, STAR-Geschichten, jederzeit Daten exportieren, bevorzugter Support per E-Mail. Darunter ein korallenrotes Etikett: „18 / 20 sind hier gegangen.“ CTA: In die Warteliste eintragen. Rechts drei gestapelte Panels: „Worauf man sich einlassen musste“ (60 Tage kostenlos testen, bevor etwas abgebucht wird, 50 % Rabatt auf den regulären Preis für ein Jahr, zwei zusätzliche Monate kostenlos im Jahresabo, jederzeit kündbar), „So lese ich das“ in Korallenrot (der Preis war nicht die Wand, die Verbindlichkeit war es) und „Stripe-Schranke · Ergebnis“ (2 Karten eingegeben, 0 Onboardings abgeschlossen, 0 bezahlt).",
  },
  "figure-6": {
    alt: "Liniendiagramm der Retention für die Anmeldungen jeder Woche.",
    description:
      "Retention-Kurve nach Anmeldewoche. Fünf Linien (Woche 1 der Beta: 16. Dez., 20 %; Woche 2: 23. Dez., 18 %; Woche 3: 13. Jan., 20 %; Woche 4: 27. Jan., 20 %; Woche 5: 17. Feb., 22 %) zeigen die aktive Nutzung in den folgenden Wochen. Alle fünf Linien beginnen in Woche null bei 100 %, laufen in Woche eins und zwei auseinander, weil Änderungen am Onboarding den frühen Wert verschieben, und treffen sich in Woche drei in einem schattierten Band mit der Aufschrift „Konvergenz“. In Woche vier liegen alle fünf Kohorten in einem engen Bereich um einen Boden von 22 %.",
  },
  "p-22":
    "Schonungslos gelesen sagt dieser Funnel: ein starker Top of Funnel aus dem persönlichen Netzwerk, eine harte Wand an der Kreditkarten-Schranke und, wenn die Schranke weg ist, so wenig Beteiligung, dass sieben der zehn aus der kostenlosen Kohorte in Woche vier nichts mehr festhielten. Null zahlende Nutzer auf beiden Wegen. Der Preis war das sichtbare Scheitern. Die Gewohnheit war das tiefere.",
  "p-23":
    "Das qualitative Signal sagte dasselbe. Ich hielt es in einer Notiz an mich selbst fest: <em>„Die Leute sehen ein Problem darin, ihre Erfolge festzuhalten und sich auf 1:1-Gespräche und Beurteilungen vorzubereiten, aber sie scheinen nicht bereit, etwas dafür zu tun.“</em> Dieser Satz ist das ganze Post-Mortem im Kleinen. Zustimmung ohne Einsatz ist die Definition eines Vitamins, nicht eines Schmerzmittels: das Muster der Workout-App, das Muster der Abnehm-App, das Muster des Ernährungstrackers. Die Leute formulieren das Ziel, melden sich an, um es zu erreichen, und kommen dann nicht verlässlich, um die Arbeit zu tun. Ich schrieb den Satz auf und baute weiter.",
  "the-signals-i-explained-away": "Signale, die ich wegerklärte",
  "p-24": "Das ist der Abschnitt, auf den es ankommt.",
  "p-25":
    "Die Kennzahl, mit der ich mich immer wieder beruhigte, war die Umfrage selbst. Vierzehn Menschen beantworteten vierzehn Fragen mit Sorgfalt; das waren keine hingeworfenen Antworten von Leuten mit beiläufigem Interesse. Ihre Tiefe und Genauigkeit fühlten sich wie ein Signal an. Mein Fehler war zu glauben, ein gut formuliertes Problem liege nah an der Bereitschaft, auch wirklich zu kommen. Das sind zwei verschiedene Dinge, und die Umfrage hatte es mir schon gesagt. Unter <em>Was würde Sie davon abhalten, olllo regelmäßig zu nutzen</em> ging es in den häufigsten Antworten um die Gewohnheit, nicht um den Preis: zu viel Aufwand, noch ein Tool zu pflegen, nicht daran denken wiederzukommen. Ein Tool, das einen täglich ums Festhalten bittet, löst das nicht, indem es kostenlos ist; es macht es schlimmer.",
  "p-26":
    "Das Muster ist in der Git-Historie zu sehen. Jedes Mal, wenn die Zahlen schwach waren, baute ich ein Feature dazu. Sprachaufnahme. Reflexion mit mehreren Agenten. Klügere Zusammenfassungen. Empfehlungsschleifen. Jedes davon ließ sich für sich genommen begründen, und jedes war ein Weg, der Basisrate auszuweichen, die die Umfrage längst gezeigt hatte: Die Menschen, die dieses Problem am klarsten formulierten, formulierten in derselben Umfrage auch, warum sie nicht täglich kommen würden, um es zu lösen.",
  "figure-7": {
    alt: "Zeitachse von Dezember 2025 bis März 2026 mit dem Punkt, an dem die Entscheidung hätte fallen können.",
    description:
      "Horizontale Zeitachse von Dezember 2025 bis März 2026, darüber ein Balkendiagramm „Ausgelieferte Features pro Woche“, darunter fünf nummerierte Markierungen. Markierung 1 (W05, HÄTTE ENTSCHEIDEN KÖNNEN, in Korallenrot): Retention-Signal zum ersten Mal lesbar, Onboarding von Kohorte A abgeschlossen, Abfall in Woche zwei sichtbar. Markierung 2 (W09, WEITERGEBAUT): Sprachaufnahme ausgeliefert. Markierung 3 (W12, WEITERGEBAUT): Reflexion mit mehreren Agenten. Markierung 4 (W14, WEITERGEBAUT): Empfehlungsschleifen. Markierung 5 (W17, TATSÄCHLICH ENTSCHIEDEN): Abschaltung, März 2026. Ein korallenrot schraffiertes Band mit der Aufschrift „DIE LÜCKE · 12 WOCHEN“ reicht von Markierung 1 bis Markierung 5. Drei Karten darunter fassen zusammen: Woche 5 (hier war das Signal lesbar), 12 Wochen (Sprachaufnahme, Reflexion mit mehreren Agenten, Empfehlungsschleifen, jedes für sich genommen begründbar) und Woche 17 (einem Produkt den Stecker ziehen, an das ich immer noch glaube, weil der Markt es nicht tut).",
  },
  "p-27":
    "Es gibt eine Version dieses Produkts, die funktioniert hätte. Sprachaufnahme gehört vermutlich nicht dazu. Vermutlich gehört ein Gespräch dazu, das ich zu selten geführt habe: <em>„Würden Sie heute X $ zahlen, bevor ich einen einzigen Bildschirm baue?“</em> Dieses Gespräch kostet nichts, und es hätte mir in wenigen Wochen gesagt, wofür ich vier Monate und ein Kohortenexperiment gebraucht habe.",
  "what-id-do-differently": "Was ich anders machen würde",
  "p-28":
    "Die Gewohnheit vor dem Tool testen. Eine Kohorte von zehn Menschen, mit wöchentlichen Gesprächen von fünfzehn Minuten und der Bitte, bis Ende der ersten Woche drei Erfolge festzuhalten, mit nichts als einer Notiz-App. Wenn sich die Gewohnheit bei zehn Menschen nicht bildet, die einem Gespräch zugestimmt haben, bildet sie sich auch nicht bei zehntausend, die das nie tun werden. Dieses Experiment kostet nichts, dauert zwei Wochen und sagt Ihnen, ob es sich lohnt, den Rest zu bauen.",
  "p-29":
    "Erst verkaufen, dann bauen. Eine Landingpage, ein Stripe-Checkout, das Versprechen, das Geld zurückzugeben, wenn ich nicht in 60 Tagen liefere. Wenn 30 Leute zahlen, gibt es Nachfrage. Wenn 3 Leute zahlen, weiß ich das, bevor ich eine Zeile Code schreibe. Ich hatte die gesamte Infrastruktur für diesen Test und habe ihn zu spät gemacht.",
  "p-30":
    "Ein engeres ICP. Nicht „Wissensarbeiter, die Leistungsbeurteilungen haben“. Das sind fast alle. Eher „Senior Engineers in Unternehmen mit formalen Beförderungsunterlagen, die sich gerade auf einen Zyklus in den nächsten 90 Tagen vorbereiten“. Dringlichkeit ist der Filter, der Schmerzmittel von Vitamin trennt, und ich habe zu lange Beta-Nutzer angeworben, die das Problem im Prinzip hatten statt in diesem Quartal.",
  "p-31":
    "Import statt Gewohnheit. Das tägliche Festhalten ist das, was das Produkt am meisten verlangt und was die Conversion am stärksten zerstört. Eine Version, die vorhandene Signale aus Slack, E-Mail und Kalender liest und die Akte vorausfüllt, würde den Kaltstart beseitigen. Die Gewohnheit kann kommen, wenn der Nutzen offensichtlich ist, nicht vorher.",
  "p-32":
    "Ein Experiment zur Zahlungsbereitschaft im ersten Monat, nicht im vierten. Beim Solo-Bauen lässt sich nichts so schwer ausblenden wie die versunkenen Kosten eines funktionierenden Produkts. Stellen Sie die unbequeme Preisfrage, solange es noch billig ist, das Produkt zu beenden.",
  "p-33":
    "Ein einziges Aktivierungsereignis optimieren, keinen Funnel. Nicht „sie haben es in der ersten Woche genutzt“. Etwas Schärferes, etwa „sie gingen mit Notizen aus diesem Tool in ein echtes 1:1-Gespräch“. Alles andere ist ein Näherungswert.",
  "p-34":
    "Zuerst mit Menschen messen, dann mit Instrumenten. Fünfzehn Minuten Gespräch mit jedem der ersten zehn oder zwanzig Nutzer sagen Ihnen in einer Woche mehr als ein Drip-System in drei Monaten. Der Growth-Stack hätte irgendwann gezeigt, wie schwach die Nachfrage war; die Gespräche hätten es in Woche zwei gezeigt. Ausführlich steht diese Lehre in <a5>Growth Engineering</a5>.",
  "what-id-still-do-the-same": "Was ich wieder so machen würde",
  "p-35":
    "Wie ich das Problem gefasst habe. Die Umdeutung zu einer Frage von Gedächtnis und Erinnern hält stand. Die drei Videoskripte lesen sich immer noch wie scharfes Produktdenken, und ich würde mit ihnen jeden künftigen Pitch zum Thema Karriereentwicklung eröffnen.",
  "p-36":
    "Solo ausliefern mit der Disziplin eines Teams. Speckit, die Verfassung, die Prüfungen vor dem Merge. Das hat mich vor der klassischen Solo-Falle bewahrt: endlos wachsender Umfang, getarnt als Fortschritt. Im Detail in <a6>Kultur als Code</a6>.",
  "p-37":
    "Eine gestufte Modellstrategie, die nach Latenz auswählt. Haiku für schnelles Klassifizieren, Sonnet für interaktives Schlussfolgern, kein Hammer für alles. Die UX blieb über achtunddreißig Features hinweg flott (und die monatliche KI-Rechnung blieb als Nebeneffekt im Rahmen, aber danach wurde das Modell nicht ausgewählt). Im Detail in <a7>KI-Produkthandwerk</a7>.",
  "p-38":
    "Auf das Aufhören setzen. Die Entscheidung, Schluss zu machen, ist das Urteil, bei dem ich mir am sichersten bin. Einem Produkt den Stecker zu ziehen, an das ich immer noch glaube, weil der Markt es nicht tut: Diese Fähigkeit soll dieses Portfolio mehr als jede andere zeigen.",
  "what-im-taking-with-me": "Was ich mitnehme",
  "p-39":
    "Eine Codebasis, deren Autor ich einstellen würde. Eine Reihe von Produktentscheidungen, die ich im Detail verteidigen kann. Ein schärferer Blick für die Lücke zwischen „interessantes Problem“ und „tragfähiges Produkt“.",
  "p-40":
    "Falls Sie das hier lesen, um über eine Einstellung zu entscheiden: Auffallen soll Ihnen nicht, dass olllo ausgeliefert wurde. Sondern dass es beendet wurde.",
} satisfies typeof En.theHonestPostMortem;
