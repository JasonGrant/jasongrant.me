import type * as En from "../en/work-olllo-culture-as-code";

// The German text of this study. A machine translation of
// ../en/work-olllo-culture-as-code.ts.
export const cultureAsCode = {
  "culture-as-code-speckit-and-enforcement": "Kultur als Code: Speckit und Durchsetzung",
  "p-1":
    "Wie ich die Leitplanken, die ein Team von zehn bräuchte, für ein Team von einem gebaut habe, und warum das in vier Monaten Solo-Ausliefern die Entscheidung mit der größten Zugkraft war.",
  "figure-1": {
    alt: "Diagramm in zwei Panels: Regeln, die festgelegt sind, und die Prüfungen, die sie durchsetzen.",
    description:
      "Diagramm in zwei Panels. Oberes Panel mit der Aufschrift .specify/memory/constitution.md (v1.7.0): „Die Verfassung: sieben nicht verhandelbare Prinzipien“ als Raster aus sieben Karten, nummeriert von 01 bis 07: Teststrategie (1.0.0), Internationalisierung (1.1.0), Organisation der Komponenten (1.2.0), Testplanung (1.3.0), Datenbankmigrationen (1.4.0), Datenübertragbarkeit & Löschung (1.5.0, in Korallenrot hervorgehoben), Changelog-Pflege (1.6.0). Unteres Panel mit der Aufschrift speckit · Ablauf in sechs Phasen: „Der Workflow: sechs Phasen, der Reihe nach“ als 2×3-Raster aus Phasenkarten: specify (Feature → spec.md), clarify (3–5 Fragen → spec.md), plan (→ plan.md), tasks (→ tasks.md), analyze (Konsistenzprüfung), implement (→ Code · Tests lokal).",
  },
  opening: "Einstieg",
  "p-2":
    "Das Drehbuch für Startups ist älter als Software. Am Anfang schnell sein. Improvisiert ausliefern. Später reparieren. KI hat diesen Rat nicht verändert; verändert hat sie, dass Improvisieren nicht mehr der Preis für Tempo ist.",
  "p-3":
    "Sie können heute eine Codebasis ausliefern, auf die ein erfahrener Systemarchitekt stolz wäre, in ungefähr der Zeit, die früher das mit Klebeband zusammengehaltene MVP brauchte. Der Haken: Die Disziplin dafür gibt Ihnen die KI nicht. Weg ist nur die Ausrede, es nicht zu tun. Sie müssen immer noch wissen, wie richtig gute Arbeit aussieht, und Sie müssen sich weigern, die Teile zu überspringen, die Sie noch nicht sehen können.",
  "p-4":
    "Diese Fallstudie zeigt, wie diese Weigerung in der Praxis aussieht. Vier Monate Solo-Ausliefern, 38 nummerierte Features und eine Verfassung, die gewachsen ist wie jedes ehrliche Regelwerk: Jedes Prinzip kam an dem Tag dazu, nachdem ich gelernt hatte, warum es das schon hätte geben sollen.",
  "the-problem": "Das Problem",
  "p-5":
    "Wer solo ausliefert, scheitert auf vorhersehbare Arten, und Programmieren mit KI vervielfacht sie alle.",
  "p-6":
    "Frühere Entscheidungen bleiben undokumentiert, und mein künftiges Ich kann nicht erkennen, warum der Code so ist, wie er ist. Features driften: Eine Spezifikation beginnt als das eine und wird zu etwas anderem, ohne dass der Übergang eine Spur hinterlässt. Jede Korrektur kann etwas kaputt machen, das der ursprüngliche Autor schon entschieden hatte, und der ursprüngliche Autor bin auch ich. KI-Assistenten schreiben fröhlich ein Modul in einem Stil um, der drei anderen widerspricht, mit denen es zusammenhängt, und ohne Verkehrsregeln hat der Assistent recht damit, dass es die Regeln nicht gibt.",
  "p-7":
    "Unter all dem liegt das Problem des leeren Reviews. Im Code-Review setzen die meisten Engineering-Kulturen ihren Qualitätsanspruch durch. Solo gibt es niemanden, der das Review macht.",
  "p-8":
    "Die Antwort eines Teams von zehn ist Prozess: Spezifikationen, ADRs, Code-Standards, Testpflichten, Dokumentationspflichten, PR-Vorlagen. Meine Wette vor vier Monaten war, dass diese Artefakte für einen Solo-Entwickler mehr wert sind als für ein Team, weil gerade ein Solo-Entwickler seinem früheren Ich vertrauen können muss.",
  "the-workflow": "Der Workflow",
  "p-9":
    "Der Workflow baut auf <a1>Speckit</a1> auf, einer quelloffenen Sammlung von Vorlagen für KI-gestützte Feature-Spezifikationen. Speckit gibt Ihnen die sechs Phasen und die Vorlagen; die Disziplin besteht darin, jedes Feature durch jede Phase zu führen, jedes Mal.",
  "p-10":
    "Jedes Feature in olllo geht ohne Ausnahme durch diese sechs Phasen, bevor eine Zeile Code für die Umsetzung geschrieben wird.",
  "p-11": "Die sechs Phasen:",
  "list-1": [
    "<code>specify</code> erzeugt eine <code>spec.md</code> aus einer Feature-Beschreibung in normaler Sprache",
    "<code>clarify</code> stellt 3–5 gezielte Fragen zu mehrdeutigen Anforderungen und schreibt die Antworten in die Spezifikation zurück",
    "<code>plan</code> erstellt das technische Design: Datenmodell, Integrationspunkte, Abhängigkeiten",
    "<code>tasks</code> erstellt eine nach Abhängigkeiten geordnete Aufgabenliste, jede Aufgabe mit Akzeptanzkriterien und Anforderungen an die Testabdeckung",
    "<code>analyze</code> prüft die Konsistenz zwischen Spezifikation, Plan und Aufgaben und findet Widersprüche vor dem Code",
    "<code>implement</code> erzeugt den Code Aufgabe für Aufgabe, mit lokaler Testprüfung bei jedem Schritt",
  ],
  "figure-2": {
    alt: "Sechs Karten für die Speckit-Phasen, jede mit Eingabe, Ausgabe und der nötigen Aufmerksamkeit.",
    description:
      "Sechs Phasenkarten in einem 2×3-Raster, jede beschriftet mit Eingabe/Ausgabe und einer Markierung für die Last. Phase 01 specify, GERINGE LAST, Beschreibung in normaler Sprache → spec.md. Phase 02 clarify, HOHE LAST (Korallenrot), 3–5 Fragen zu Mehrdeutigkeiten → spec.md + Fragen und Antworten. Phase 03 plan, HOHE LAST (Korallenrot), Datenmodell · Integrationen → plan.md. Phase 04 tasks, MITTLERE LAST, nach Abhängigkeiten geordnete Liste → tasks.md. Phase 05 analyze, MITTLERE LAST, Konsistenzdurchlauf → Protokoll über alle Artefakte. Phase 06 implement, GERINGE LAST, Ausführung Aufgabe für Aufgabe → Code · Tests. Darunter ein Liniendiagramm „Urteilslast · wo die Entscheidungen fallen“, gegenläufig zum Tippen: Die Last steigt bei clarify und plan und fällt bis implement ab.",
  },
  "p-12":
    "Ein echtes Beispiel. Feature <code>036-knowledge-user-context</code> ersetzte drei bestehende Onboarding-Karten (Arbeitskontext, Vorlieben, Benachrichtigungen) durch einen einzigen Gesprächsablauf mit KI. Die <code>spec.md</code> hat tatsächlich einen Abschnitt „Klärungen“, mit fünf Frage-Antwort-Paaren aus der Phase clarify. Jedes davon ist eine Entscheidung, die ohne den Prozess als unausgesprochene Annahme ausgeliefert worden wäre:",
  "quote-1": [
    "<strong>F:</strong> Soll Knowledge die Berichtslinien erfassen (Zahl der direkt unterstellten Personen, Beziehung zur Führungskraft, Rhythmus der 1:1-Gespräche)?",
    "<strong>A:</strong> Ja, vollständig: Zahl der direkt unterstellten Personen, Rolle/Titel der Führungskraft (nicht der Name), Rhythmus der 1:1-Gespräche. Namen von Personen werden in „Kontakte“ mit verschlüsseltem realName gespeichert, erreichbar per @-Erwähnung. Der Nutzer wird über die Verschlüsselung und das Anlegen der Kontakte informiert.",
  ],
  "p-13":
    "Diese eine Klärung zog eine Entscheidung zur Verschlüsselung, eine Integration mit „Kontakte“ und einen neuen Text für die Nutzer nach sich. Ohne die Phase clarify wäre mindestens eines der drei übersehen oder bei der Umsetzung stillschweigend entschieden worden.",
  "figure-3": {
    alt: "Der Abschnitt „Klärungen“ einer Feature-Spezifikation, als Fragen und Antworten.",
    description:
      "Eine gerenderte Ansicht von specs/036-knowledge-user-context/spec.md § Klärungen. Titel: „Fünf Mehrdeutigkeiten aufgedeckt und geklärt, bevor es eine Aufgabendatei gab.“ Fünf Blöcke mit Frage und Antwort: F01 Soll Knowledge die Berichtslinien erfassen (Zahl der direkt unterstellten Personen, Beziehung zur Führungskraft, Rhythmus der 1:1-Gespräche)? Ja, vollständig; darunter markiert: Entscheidung zur Verschlüsselung, Integration mit „Kontakte“ und ein neuer Text für die Nutzer. F02 Soll der Gesprächsablauf überspringbar sein oder Pflicht für den Abschluss des Onboardings? Überspringbar, drei Hinweise, bevor er sich wegklicken lässt; markiert: Zustandsmodell des Onboardings und Einstieg in den Einstellungen. F03 Was macht Knowledge mit den drei Onboarding-Karten, die es ersetzt? Ganz entfernen, Werte migrieren, Telemetrie-Ereignis; markiert: Migrationsskript und Telemetrie. F04 Locale: Wie soll Knowledge mit nicht englischen Kontaktnamen mit diakritischen Zeichen umgehen? NFC-normalisiert speichern, Suche ohne Beachtung der Akzente, Anzeige behält die Zeichen; markiert: Spezifikation des Suchindex. F05 Wie lange werden Knowledge-Rohtranskripte im Vergleich zu strukturierten Feldern aufbewahrt? Transkripte werden nach 30 Tagen gelöscht, strukturierte Felder bleiben; markiert: Hook für die Datenübertragbarkeit und Text zum Datenschutz.",
  },
  "p-14":
    "Wenn die Umsetzung beginnt, ist das Budget für Mehrdeutigkeit aufgebraucht, und die Umsetzung ist Ausführung statt Erkundung.",
  "p-15":
    "Die Phase implement ist in jedem KI-gestützten Workflow die lauteste. Dort tippt der Assistent am sichtbarsten. Aber bei jedem Feature in olllo steckte meine Zeit in den früheren Phasen: Recherche lesen, die Spezifikation schärfen, den schwereren, langfristigen Weg wählen statt des leichteren, kurzfristigen, den die Recherche nahelegte. Die Phasen clarify und plan gibt es, um diese Abwägungen sichtbar zu machen. Die Phase implement gibt es, damit die sichtbaren Entscheidungen im Code ankommen. Die KI hat das meiste getippt. Entschieden hat sie nichts.",
  "p-16": "Das Spec-Verzeichnis für <code>036</code> enthält am Ende neun Artefakte:",
  "figure-4": {
    alt: "Kommentierter Dateibaum mit den neun Spec-Dateien eines Features.",
    description:
      "Kommentierter Dateibaum von specs/036-knowledge-user-context/. Vier Plätze sind in Korallenrot mit IMMER markiert: spec.md (was wir bauen und warum), plan.md (wie wir es bauen), tasks.md (nach Abhängigkeiten geordnete Schritte), quickstart.md (wie man das Feature lokal startet). Zwei Plätze mit OFT: research.md (herangezogene externe Quellen), decisions.md (nicht offensichtliche Entscheidungen). Drei Plätze mit BEI BEDARF: data-model.md (Änderungen am Schema), contracts/ (API-Verträge), checklists/ (Prüfung speziell für das Feature).",
  },
  "p-17":
    "Jedes Feature bekommt dieselben neun Plätze. Nicht alle sind immer voll; manche bestehen aus einem einzigen Satz. Aber die Form ist dieselbe, und deshalb bleiben auch zwei Monate alte Features lesbar.",
  "the-constitution": "Die Verfassung",
  "p-18":
    "Die Verfassung ist eine einzige Datei, versioniert wie Code: <code>.specify/memory/constitution.md</code>, derzeit in Version 1.7.0, zuletzt ergänzt am 2026-03-23. Sie legt sieben nicht verhandelbare Prinzipien fest.",
  "p-19":
    "Jedes Prinzip ist benannt, als Regel gefasst und begründet. Prinzip 5 gibt es, weil ich einmal Daten verloren habe. Prinzip 6 gibt es, weil es Artikel 17 DSGVO gibt. Prinzip 7 gibt es, weil ich Changelog-Einträge mal lieferte und mal nicht, bis ich sie zur Pflicht machte.",
  "figure-5": {
    alt: "Sieben Karten, eine pro Verfassungsprinzip, jede mit dem Vorfall, der dazu führte.",
    description:
      "Nummerierte Liste von sieben nicht verhandelbaren Verfassungsprinzipien, jede Karte mit Regel, Version, Datum und der Narbe, aus der das Prinzip entstand. 01 Teststrategie (1.0.0 · 2025-11-09): hybrider Abfrageansatz, semantische Abfragen für stabile UI und data-testid für dynamische / i18n-empfindliche Inhalte. Narbe: Selektoren, die in en-US funktionierten, brachen bei spanischem Text. 02 Internationalisierung (1.1.0 · 2025-11-17): keine fest codierten Texte für Nutzer; alles läuft über next-intl. Narbe: ein Toast-Text, der bei einem Hotfix als Literal hineingeschmuggelt wurde. 03 Organisation der Komponenten (1.2.0 · 2025-12-09): Hierarchie in vier Schichten, Primitives → geteilt → Shell → _components der Feature-Route. Narbe: Zwei Kopien derselben zusammengesetzten Komponente liefen drei Wochen lang auseinander. 04 Testplanung (1.3.0 · 2025-12-13): Testaufgaben entstehen zusammen mit den Umsetzungsaufgaben; Tests laufen vor dem PR lokal durch. Narbe: Die Testabdeckung sank, solange Tests immer „das nächste Ticket“ waren. 05 Datenbankmigrationen (1.4.0 · 2026-01-13): nur Befehle mit dotenv-Wrapper; Annahmen, die nur für die Produktion gelten, stehen ausdrücklich da. Narbe: eine Migration gegen die falsche Umgebung. 06 Datenübertragbarkeit & Löschung (1.5.0 · 2026-01-13, korallenrot auf dunklem Petrol hervorgehoben): Jedes neue Modell mit Nutzerdaten aktualisiert die Dienste für Export + Löschung samt Audit-Log. Narbe: Es gibt Artikel 17 DSGVO; die Modelle für Quartalsrückblicke wären fast nicht hineingekommen. 07 Changelog-Pflege (1.6.0 · 2026-02-05): Änderungen für Nutzer brauchen einen Eintrag, interne nicht, Zweifelsfälle werden in clarify geklärt. Narbe: drei Features ohne Changelog-Eintrag ausgeliefert, und niemand war da, der es gemeldet hätte.",
  },
  "p-20":
    "Ergänzungen an der Datei werden nachverfolgt, mit semantischer Versionierung. Jede Ergänzung ist eine Narbe.",
  "figure-6": {
    alt: "Zeitachse der Ergänzungen zur Verfassung, jeweils mit ihrem Auslöser.",
    description:
      "Vertikale Zeitachse der Ergänzungen zur Verfassung, jeder Eintrag mit Version, Ergänzung und Datum sowie einer einzeiligen kursiven Notiz zum Auslöser. 1.0.0 (2025-11-09) Erste Verfassung: Gründungsprinzip. 1.1.0 (2025-11-17) Internationalisierung ergänzt: fest codierte Texte in freier Wildbahn entdeckt. 1.2.0 (2025-12-09) Organisation der Komponenten ergänzt: fast gleiche Komponenten liefen auseinander. 1.3.0 (2025-12-13) Testplanung ergänzt: Tests kamen als Nachtrag, die Testabdeckung sank. 1.3.1 (2026-01-02) Regeln zur Überprüfung von Workarounds ergänzt: Zwei Workarounds hatten ihren Grund überlebt. 1.4.0 (2026-01-13) Datenbankmigrationen ergänzt: Das Fehlen machte sich bei einer Umstellung in der Produktion bemerkbar. 1.5.0 (2026-01-13, in Bernstein hervorgehoben) Datenübertragbarkeit & Löschung ergänzt: Die Arbeit an DSGVO/CCPA legte die Lücke offen. 1.6.0 (2026-02-05) Changelog-Pflege ergänzt: ohne Einträge ausgeliefert, zur Pflicht gemacht. 1.7.0 (2026-03-23, in Korallenrot hervorgehoben) Lokale Testprüfung ergänzt: ein CI-Fehler, der sich lokal in 15 Sekunden hätte finden lassen.",
  },
  "the-gates": "Die Prüfungen",
  "p-21": "Prinzipien sind nichts ohne Durchsetzung. In den Prüfungen summiert sich die Disziplin.",
  "figure-7": {
    alt: "Der Weg von der Codeänderung bis in die Produktion mit seinen sechs Prüfungen.",
    description:
      "Eine Strecke „Codeänderung → Produktion“ mit sechs Markierungen am oberen Rand und darunter ein 2×3-Raster aus Prüfungskarten. Prüfung 01 Vor dem Merge · CI (.github/workflows/ci.yml): Unit-Tests für das Datenbankpaket, die App und die gemeinsamen Pakete; jeder fehlgeschlagene Test zählt, keine Ausnahme nach dem Motto „Bei mir lokal lief es“. Prüfung 02 Vor dem PR · Workflow (speckit · Phase implement): Betroffene Tests müssen lokal laufen und bestehen, bevor ein PR erstellt wird; durchgesetzt durch Vorlage und Muskelgedächtnis. Prüfung 03 Dokumentation · Artefakte (specs/NNN-*/): spec.md, plan.md, tasks.md liegen vor; Aufgaben nennen Prinzipien mit Nummer; fehlende Changelog-Einträge fallen in der Phase analyze auf. Prüfung 04 Sicherheit · vier Workflows (sast / dast / secrets / dep-audit): SAST, DAST, Suche nach Secrets und Prüfung der Abhängigkeiten bei jedem Push; ein fest codierter API-Schlüssel käme nicht durch, selbst wenn ich ihn im eigenen Review übersähe. Prüfung 05 KI-Verhalten · Evals (.github/workflows/ai-eval.yml): Tests der Modellausgabe in der CI, Prompt-Änderungen müssen messbares Verhalten bestehen; findet Prompt-Änderungen, die nachgelagerte Ausgaben verschieben. Prüfung 06 Lebendiger Kontext · CLAUDE.md (Wurzel des Repos): Der Assistent liest sie in jeder Sitzung, Konventionen werden im selben PR aktualisiert; Vorschläge bleiben auf Linie, statt zu den Gewohnheiten der Trainingsdaten zu driften.",
  },
  "pre-merge-via-ci": "Vor dem Merge: CI",
  "p-22":
    "Jeder PR führt über <code>.github/workflows/ci.yml</code> Unit-Tests für das Datenbankpaket, die App und die gemeinsamen Pakete aus. Der Build schlägt fehl, wenn ein Test fehlschlägt. Keine Ausnahme nach dem Motto „Bei mir lokal lief es“.",
  "pre-pr-via-the-workflow-itself": "Vor dem PR: der Workflow selbst",
  "p-23":
    "Der Speckit-Schritt <code>implement</code> weigert sich, einen PR zu erstellen, wenn betroffene Tests nicht lokal gelaufen sind und bestanden haben. Diese Regel steht in der Verfassung (Prinzip 4) und in den Speckit-Vorlagen und wird damit im Verhalten des Assistenten ebenso durchgesetzt wie in meinem eigenen Muskelgedächtnis.",
  "documentation-via-required-artifacts": "Dokumentation: Pflichtartefakte",
  "p-24":
    "Ein Feature ist erst fertig, wenn <code>spec.md</code>, <code>plan.md</code> und <code>tasks.md</code> vorliegen. Umsetzungsaufgaben nennen Verfassungsprinzipien mit Nummer. Wird ein neues Feature für Nutzer ohne Changelog-Eintrag ausgeliefert, meldet es die Phase <code>analyze</code>.",
  "security-via-four-dedicated-workflows": "Sicherheit: vier eigene Workflows",
  "p-25":
    "SAST, DAST, die Suche nach Secrets und die Prüfung der Abhängigkeiten laufen bei jedem Push. Allein dass es <code>security-secrets.yml</code> gibt, bedeutet: Ein fest codierter API-Schlüssel kommt nicht durch, selbst wenn ich ihn im eigenen Review übersehe.",
  "ai-behavior-via-evals": "KI-Verhalten: Evals",
  "p-26":
    "<code>ai-eval.yml</code> führt in der CI Tests der Modellausgabe aus. Ohne diese Prüfung würde leicht aus Versehen ein Prompt geändert, ohne dass jemand die nachgelagerte Ausgabe kontrolliert; mit ihr müssen Prompt-Änderungen messbares Verhalten bestehen.",
  "living-context-via-claude-md": "Lebendiger Kontext: CLAUDE.md",
  "p-27":
    "Der Assistent liest <code>CLAUDE.md</code> in jeder Sitzung. Entwickeln sich Konventionen weiter, wird die Datei im selben PR aktualisiert wie die Konvention. So bleiben die Vorschläge des Assistenten auf dem aktuellen Stand, statt zu den Gewohnheiten der Trainingsdaten zu driften.",
  "what-the-gates-didnt-catch": "Was die Prüfungen nicht fanden",
  "p-28":
    "Die meisten Fallstudien über Engineering-Prozesse erzählen davon, wie die Prüfung einmal einen Bug fand. Diese hier erzählt etwas anderes: wie die Prüfung ihn einmal nicht fand und was daraus wurde.",
  "p-29":
    "Am 13. Januar 2026 nahm ich Prinzip 6 in die Verfassung auf: Jedes neue Modell mit Nutzerdaten muss die Dienste für Export und Löschung aktualisieren. Das Prinzip kam während der Arbeit an DSGVO/CCPA dazu, als ich die Dienste gerade gebaut und gemerkt hatte, dass „jedes Modell“ eine längere Liste war als angenommen.",
  "p-30":
    "Achtzehn Tage später, am 31. Januar 2026, pushte ich <code>ea14b27</code> direkt auf master: <code>fix(database): add quarterly review models to user data services</code>. Ein Feature, das ich zwischen diesen beiden Daten ausgeliefert hatte, brachte neue Modelle mit Nutzerdaten mit, ohne die Dienste zu aktualisieren. Das Prinzip gab es. Durchsetzen musste es immer noch ich. Ich übersah es beim Feature, fand es später im eigenen Review und behob es mit einem direkten Push.",
  "p-31":
    "Das ist gerade noch einmal gut gegangen, und genau solche Fälle soll der Rest der Verfassung seltener machen. Lesen Sie die Versionsgeschichte noch einmal mit diesem Gedanken im Kopf:",
  "list-2": [
    "1.6.0 (2026-02-05) ergänzte die Changelog-Pflege, nachdem ich Features ohne Changelog-Einträge ausgeliefert hatte",
    "1.4.0 und 1.5.0 (2026-01-13) ergänzten Datenbankmigrationen und Datenübertragbarkeit an dem Tag, an dem ich beides vermisste",
    "1.3.0 (2025-12-13) ergänzte die Testplanung, nachdem ich Tests als Nacharbeit ausgeliefert und zugesehen hatte, wie die Testabdeckung sank",
    "1.7.0 (2026-03-23) ergänzte die lokale Testprüfung während Feature 038, nach einem CI-Fehler, der sich lokal in fünfzehn Sekunden hätte finden lassen",
  ],
  "p-32":
    "Jede Ergänzung ist ein Post-Mortem, festgeschrieben als Regel. Von oben nach unten gelesen ist die Versionsgeschichte ein Lehrplan: jede Lehre, die ich der nächsten Person am ersten Tag mitgeben würde, in der Reihenfolge, in der ich sie auf die harte Tour gelernt habe.",
  "figure-8": {
    alt: "Zwei Panels zeigen einen Fehler, den die Prüfungen nicht fanden.",
    description:
      "Zwei Panels übereinander zeigen, was gerade noch einmal gut ging. Oben links („Das Prinzip“): Prinzip 06 · 2026-01-13, jedes neue Modell mit Nutzerdaten muss die Dienste für Export und Löschung aktualisieren. Oben rechts („Der Patch“, dunkles Petrol): ea14b27 → master · 2026-01-31, fix(database): add quarterly review models to user data services. Darunter eine Zeitachse „18 Tage · das Prinzip gab es · durchsetzen musste es immer noch ich“: Verfassung v1.5.0 (2026-01-13) ergänzt Prinzip 6; Feature ausgeliefert (2026-01-18) mit neuen Modellen für Quartalsrückblicke, Dienste nicht aktualisiert; weitere Merges (2026-01-25), die Codebasis wächst auf der Lücke weiter; ea14b27 → master (2026-01-31, in Korallenrot hervorgehoben), direkter Push, fix(database): add quarterly review models to user data services.",
  },
  "the-outcome": "Das Ergebnis",
  "p-33":
    "38 nummerierte Feature-Branches, ausgeliefert zwischen Dezember 2025 und März 2026. Branches <code>001</code> bis <code>040</code>, mit zwei Lücken, wo Features zusammengelegt wurden. Jeder folgte demselben Workflow in sechs Phasen. Jeder erzeugte dieselben neun Artefakte in seinem Spec-Verzeichnis. Jeder musste vor dem Merge die Prüfung von Tests und Dokumentation bestehen.",
  "p-34":
    "Die messbare Konsistenz: Ein Feature von vor zwei Monaten ist in Minuten lesbar, nicht in Stunden. Die Spezifikation sagt mir, was wir entschieden haben, die Klärungen sagen mir, warum, die Aufgaben sagen mir, was gebaut wurde, die Verfassung sagt mir, welche Regeln galten. Es gibt keine Archäologie. Es gibt nur Lesen.",
  "p-35":
    "Es ging bei diesem Tausch nie um Tempo; es ging um Schulden. Jedes Startup, das ich beim Wachsen beobachtet habe, ist gegen dieselbe Wand gelaufen: Im zweiten Jahr geht etwas nach dem anderen kaputt, weil die frühe Observability dünn war, die frühen Tests nicht ausreichten, die frühen Entscheidungen nirgends standen. Das bei voller Größe nachzurüsten kostet mehr, als es im ersten Monat gekostet hätte. Speckit und die Verfassung waren die Wette, dass ich diesen Preis im Voraus zahlen kann, bei jedem Feature, und eine Codebasis ausliefere, vor der später keine Steilwand aus Schulden steht.",
  "what-id-port-to-a-team": "Was ich in ein Team mitnähme",
  "p-36": "Universell, vom ersten Tag an:",
  "list-3": [
    "Die Verfassung als Code, versioniert mit Ergänzungen",
    "Die Speckit-Phase <code>clarify</code> als Pflichtschritt für jede Feature-Spezifikation",
    "Testaufgaben in derselben Aufgabendatei wie die Umsetzungsaufgaben, nicht als Nachtrag",
    "Durchsetzung jeder nicht verhandelbaren Regel in der CI, nicht per Konvention",
  ],
  "p-37": "Nur solo, im Team vermutlich gestrichen:",
  "list-4": [
    "Das volle Spec-Verzeichnis mit neun Artefakten. Eine Team-Version würde auf drei zusammenlegen: <code>spec.md</code>, <code>plan-plus-tasks.md</code>, <code>decisions.md</code>.",
    "Die Vorgabe der Phase <code>implement</code>, dass der Assistent die Tests lokal ausführt. Im Team ist die CI die Prüfung.",
    "Der Schritt „Im Zweifel fragen“ aus Prinzip 7, mit dem clarify Changelog-Einträge klärt. Ein Team würde das in der PR-Vorlage festschreiben und sich die Runde über clarify sparen.",
  ],
  "p-38":
    "Die größte Einschränkung und der Teil, den ich neu denken würde, bevor ich diesen Ansatz in ein Team bringe: Speckit wurde für einen einzigen Autor gebaut. Die Artefakte, die es erzeugt (<code>spec.md</code>, <code>plan.md</code>, <code>tasks.md</code>, <code>decisions.md</code>), eignen sich hervorragend für die Kommunikation zwischen mir und meinem künftigen Ich. Für Feedback während der Arbeit lassen sie sich schwer teilen. Es gibt keinen guten Weg, wie jemand aus dem Team einen Plan kommentieren kann, der noch geschrieben wird, keinen Weg, wie ein Designer sich zu einer Klärung äußern kann, bevor sie entschieden ist, keinen Weg, einen Plan in Alternativen zu verzweigen und eine davon auszuwählen. Eine Team-Version dieses Ansatzes braucht eine Schicht für die Zusammenarbeit: einen gemeinsamen Arbeitsbereich für laufende Spezifikationen, asynchrone Kommentare zu Klärungen, Verzweigung und Review von Plänen. Das würde ich als Nächstes bauen, wenn ich den Ansatz in ein Team bringe.",
  "p-39":
    "Zweite Lücke: ein schlanker ADR-Workflow außerhalb von Features. Übergreifende Entscheidungen („von der Postgres-Volltextsuche zu pgvector wechseln“) liegen derzeit in der Feature-Spezifikation, die sie zufällig berührt, und das ist der falsche Ort. Das Verzeichnis <code>specs/adr/</code> gibt es, aber es wird zu wenig genutzt.",
  "figure-9": {
    alt: "Zwei Listen: Praktiken für jedes Team und Praktiken, die nur zu einer einzelnen Person passen.",
    description:
      "Zwei Panels übereinander teilen die Praktiken in „Universell · vom ersten Tag an“ (4 Praktiken, Akzent in dunklem Petrol) und „Nur solo · im Team gestrichen“ (3 Praktiken, Akzent in Korallenrot). Universell: 01 Verfassung als Code: versioniert mit Ergänzungen, jedes Team braucht das; 02 Klärung als Pflichtschritt: Jede Feature-Spezifikation durchläuft 3–5 Fragen zu Mehrdeutigkeiten; 03 Testaufgaben neben der Umsetzung: dieselbe Aufgabendatei, kein späteres Ticket; 04 CI-Durchsetzung jeder Regel: Nicht Verhandelbares lebt in der CI, nicht in Konventionen. Nur solo: Spec-Verzeichnis mit neun Artefakten (→ 3 Dateien): Die Team-Version legt auf spec.md, plan-plus-tasks.md, decisions.md zusammen; lokale Tests in der Phase implement (→ nur CI): Im Team ist die CI die Prüfung, die lokale Kontrolle vor dem PR ist eine Solo-Krücke; clarify für das Changelog (→ PR-Vorlage): im Team in der PR-Vorlage festschreiben, die Runde über clarify sparen. Karte in der Fußzeile: „Die Lücke, die zuerst zu schließen ist“: Speckit wurde für einen einzigen Autor gebaut; ein Team braucht eine Schicht für die Zusammenarbeit: gemeinsame laufende Spezifikationen, Kommentare zu Klärungen, Verzweigung von Plänen.",
  },
  "why-the-discipline-compounds": "Warum sich Disziplin summiert",
  "p-40":
    "Prozessdisziplin wirkt wie Ballast, bis zu dem Moment, in dem sie keiner mehr ist, und dieser Moment kommt meist sechs Wochen nach einer Entscheidung, die Sie jetzt verfolgt. Solo-Entwickler haben keinen Senior Engineer am Ende des Flurs, den sie fragen können. Sie haben ihr früheres Ich, und das hat entweder Notizen hinterlassen oder nicht.",
} satisfies typeof En.cultureAsCode;
