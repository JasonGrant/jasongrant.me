import type * as En from "../en/work-olllo-ai-product-craft";

// The German text of this study. A machine translation of
// ../en/work-olllo-ai-product-craft.ts.
export const aiProductCraft = {
  "ai-product-craft-when-the-user-is-in-the-moment":
    "KI-Produkthandwerk: Wenn der Nutzer mitten im Moment ist",
  "p-1":
    "Wie Modelle zu ihren Aufgaben kamen, Agenten auf Ergebnisse zugeschnitten wurden und Struktur bei jedem Schritt mehr brachte als Prompts. Ein Gang durch die Modellkonfiguration mit vier Stufen, eine Spezifikation für mehrere Agenten, die eine kaputte ersetzte, und eine Eval-Suite, die jede Nacht läuft.",
  opening: "Einstieg",
  "p-2":
    "Der Nutzer ist mitten im Moment. Er tippt einen Satz über ein Meeting, das gerade zu Ende ging, bewertet die Woche, die hinter ihm liegt, oder bittet den Assistenten, ihm bei der Vorbereitung auf ein 1:1-Gespräch in fünfzehn Minuten zu helfen. Jeder KI-Aufruf musste in diesen Moment passen.",
  "p-3":
    "Drei Dinge bestimmten, welches Modell ihn übernahm: Geschwindigkeit, Korrektheit für die Aufgabe und Kosten. Wegen der ersten beiden beginnt diese Fallstudie mit Latenzbudgets und der Frage, welche Stufe zu welcher Aufgabe passt. Das dritte war bei jeder Entscheidung ein echter Faktor, nie der wichtigste. Die Kosten sind der Grund, warum das System nicht alles mit Opus erledigt; sie sind nicht der Grund, warum ein bestimmtes Modell gewählt wurde.",
  "p-4":
    "Wählen Sie die falsche Stufe, und der Nutzer spürt die Verzögerung. Ziehen Sie die Grenze eines Agenten falsch, und der Assistent redet an ihm vorbei. Legen Sie die Zuständigkeit falsch fest, und der Assistent redet über sich selbst statt über ihn. Diese Fallstudie zeigt, wie ich gewählt habe, drei Entscheidungen tief: die Stufe, der Agent und die Grenze zwischen dem, was das Modell entscheiden darf, und dem, was der Code tut.",
  "the-constraint-that-picked-the-model": "Die Vorgabe, die das Modell bestimmte",
  "p-5":
    "Die Konfiguration der Modellstufen liegt in <code>packages/ai/lib/config/model-tiers.ts</code>. Vier Stufen, jede mit einem Primärmodell, einem Fallback, einem Timeout, einer Anzahl von Wiederholungen, einer Temperatur, einer Obergrenze für Tokens und einer Obergrenze fürs Budget.",
  "p-6":
    "Von links nach rechts gelesen, ist die Absicht klar. Jede Stufe ist um ein Latenzbudget herum gebaut (3, 5, 15 und 30 Sekunden bei den vier), weil der Nutzer das zuerst spürt. Die Temperatur steigt, je generativer die Aufgabe wird. Die Token-Grenzen wachsen mit der natürlichen Länge der Aufgabe. Die Kosten wachsen mit der Modellgröße und dem gewählten Primärmodell; die Budgetgrenzen pro Anfrage gibt es, damit eine Endlosschleife das System nicht ruinieren kann, nicht als Hebel, der entscheidet, welches Modell läuft.",
  "p-7":
    "Die PII-Erkennung läuft auf der Stufe micro, weil der Nutzer mitten im Satz ist und das Modell es sich nicht leisten kann, zwei Sekunden nachzudenken. Der Verfeinerungs-Chat liegt auf balanced, weil der Assistent im Dialog ist, der Nutzer die Wörter liest, während sie eintreffen, und eine halbe Sekunde bis zum ersten Stück Text gut genug ist. Das Reflexionsgespräch läuft auf advanced, weil es die tiefste und generativste Nutzung des Systems ist und der Nutzer sich zu diesem Zeitpunkt schon auf den Moment eingelassen hat.",
  "p-8":
    "Jede Stufe hat ein Fallback-Modell von einem anderen Anbieter. Jede Anfrage läuft über das Vercel AI Gateway, überall mit <code>enabled: true</code> und ohne Ausnahme. Das Gateway liefert einheitliche Logs, Kostenverfolgung pro Anfrage und Rate Limiting. Diese Observability-Schicht macht alles andere in dieser Fallstudie erst möglich. Wenn Sie nicht sehen, was Ihre KI tut, können Sie sie nicht verbessern.",
  "figure-1": {
    alt: "Diagramm der vier Modellstufen, micro bis advanced, im Verhältnis zur Wartezeit, die ein Mensch hinnimmt.",
    description:
      "Oben verläuft eine Zeitachse des Latenzbudgets von 0 s (der Moment) bis 30 s (eingelassen), mit Marken bei 3 s, 5 s, 15 s und 30 s. Darunter vier Stufen übereinander: Stufe 01 micro (Budget 3 s), Gemini 2.0 Flash Lite als Primärmodell, Claude Haiku 3.5 als Fallback, t=0,1, 512 Tokens, Budget 0,005 $, 2× Wiederholung, zuständig für die PII-Erkennung, während der Nutzer mitten im Satz ist. Stufe 02 fast (5 s), Claude Haiku 3.5 als Primärmodell, Gemini Flash Lite als Fallback, t=0,2, 1.024 Tokens, 0,010 $, 3× Wiederholung, zuständig für kleine Hilfen im Text (taggen, klassifizieren, weiterleiten). Stufe 03 balanced (15 s), Claude Sonnet 4.5 als Primärmodell, Gemini 2.0 Flash als Fallback, t=0,5, 4.096 Tokens, 0,100 $, 3× Wiederholung, zuständig für den Verfeinerungs-Chat (gestreamter Dialog). Stufe 04 advanced (30 s), Claude Sonnet 4.5 als Primärmodell, Claude Opus 4.5 als Fallback, t=0,7, 8.192 Tokens, 0,500 $, 3× Wiederholung, zuständig für das Reflexionsgespräch (am tiefsten, am generativsten). Drei Spalten unten: Geschwindigkeit (das Latenzbudget führt), Korrektheit (die Temperatur steigt, je generativer die Aufgabe wird; die Token-Grenzen wachsen mit der natürlichen Länge), Kosten (Budgetgrenzen pro Anfrage, damit eine Endlosschleife das System nicht ruinieren kann; nie der Hebel, der das Modell bestimmt).",
  },
  "where-single-agent-got-stuck": "Wo ein einzelner Agent stecken blieb",
  "p-9":
    "Für die erste Version der wöchentlichen Reflexion baute ich, was jedes KI-Produkt baut: einen einzelnen Agenten mit einer langen, gut formulierten Systemnachricht, einer Liste von Themen und einer festen Obergrenze für die Gesamtzahl der Fragen. Der Prompt sagte dem Agenten, wie er durch die Themen gehen, was jedes abdecken, wann er zusammenfassen und wann er zum Ende kommen sollte. Es funktionierte nicht.",
  "p-10":
    "Die Diagnose steht in <code>specs/012-reflection-multi-agent/spec.md</code>. Die Produktionsdaten, die dort festgehalten sind:",
  "quote-1": [
    "Das Thema Ziele bekam 14 Fragen (Soll: 2)",
    "Wohlbefinden bekam 4 Fragen (Soll: 2)",
    "Engagement bekam 3 Fragen (Soll: 2)",
    "Der Agent erklärte sich manchmal für fertig, obwohl Themen noch nicht ausreichend abgedeckt waren",
  ],
  "p-11":
    "Die Ursache, in meinen eigenen Worten in derselben Spezifikation, ist die ganze Lehre dieses Abschnitts:",
  "quote-2": [
    "Ein einzelnes LLM kann nicht verlässlich den Stand mehrerer Themen verfolgen und harte Grenzen durchsetzen, wenn es nur Prompts dafür hat. Der Agent „vergisst“ Vorgaben, während das Gespräch voranschreitet.",
  ],
  "p-12":
    "Prompts sind Wünsche. Je länger das Gespräch, desto mehr verblasst der Wunsch. Eine Reflexion, die in drei Minuten zwölf Fragen zu sechs Themen stellen sollte, stellte einundzwanzig, vierzehn davon über Ziele, und ließ die Nutzer auf halber Strecke stehen.",
  "figure-2": {
    alt: "Balkendiagramm einer Reflexion: Das Thema Ziele bekam 14 Fragen, drei Themen bekamen keine.",
    description:
      "Anzahl der Fragen pro Thema in einer einzigen Reflexion: Ziele bekam 14 Fragen bei einem Soll von 2 (WEIT DARÜBER), Wohlbefinden bekam 4 (ÜBERSCHRITTEN), Engagement bekam 3 (ÜBERSCHRITTEN), Karriere, Leistung und Erfolge bekamen jeweils 0 (ÜBERSPRUNGEN). Drei Kästen darunter: SOLL 12 Fragen (je 2 zu sechs Themen), IST 21 Fragen (nur drei Themen), OBERGRENZE 15 insgesamt (der Agent ignorierte sie). Ursache aus Spec 012: „Ein einzelnes LLM kann nicht verlässlich den Stand mehrerer Themen verfolgen und harte Grenzen durchsetzen, wenn es nur Prompts dafür hat. Der Agent vergisst Vorgaben, während das Gespräch voranschreitet.“",
  },
  "p-13":
    "Der Fehler, den ich in der KI-Produktarbeit am häufigsten sehe: auf so ein Versagen mit besseren Prompts zu antworten. Mit längeren Prompts. Mit schlaueren Prompts. Es ist auch mein Fehler; die frühen Fassungen des Reflexions-Prompts stehen noch in der Git-Historie, jede länger als die vorige, jede ein Versuch, die Vorgaben noch nachdrücklicher festzuschreiben. Über einen bestimmten Punkt hinaus brachte keine davon etwas, weil das Modell nie der richtige Ort für harte Vorgaben war.",
  "the-orchestrator-specialist-pattern": "Das Muster Orchestrator + Spezialisten",
  "p-14":
    "Die Lösung lag in der Struktur, nicht im Prompt. Die neue Architektur, ausgeliefert als Feature 012, ersetzt den monolithischen Agenten durch drei Schichten:",
  "list-1": [
    "Ein Orchestrierungsagent, der den Ablauf steuert und Grenzen mit harten Zustandsprüfungen im Code durchsetzt, nicht in Prompts",
    "Agenten für einzelne Themen (Engagement, Wohlbefinden, Karriere, Leistung, Erfolge), die sich jeweils 2 bis 4 Fragen lang auf ein einziges Gebiet konzentrieren",
    "Eine Heuristik zur Antwortlänge, die entscheidet, ob es weitergeht oder gewechselt wird: weitermachen, wenn die Antwort des Nutzers kürzer als 20 Wörter ist, sonst nach 2 Fragen wechseln",
  ],
  "p-15":
    "Der Orchestrator übernimmt den Teil, den das Modell nicht verlässlich konnte: den Stand verfolgen. Hat Engagement sein Minimum erreicht? Hat ein Thema sein Maximum überschritten? Nähert sich die Gesamtzahl der Obergrenze von 15 Fragen? Das sind jetzt Prüfungen im Programm, keine Bitten im Prompt. Der Orchestrator übergibt das Gespräch an den nächsten Themenagenten, wenn seine Prüfungen es sagen.",
  "p-16":
    "Jeder Themenagent ist das, was ein Engineering Manager einen Experten nennen würde: zuständig für ein klar umrissenes Ergebnis, geübt darin, es zu erreichen, blind für alles andere. Engagement weiß nichts von Karriere. Karriere weiß nichts von Wohlbefinden. Nur der Orchestrator kennt das Ganze. Diese Trennung hielt das Gespräch in Bewegung.",
  "figure-3": {
    alt: "Diagramm eines Orchestrierungsagenten, der Fragen an je einen spezialisierten Agenten pro Thema leitet.",
    description:
      "Oben ein Block „Orchestrierungsagent“ mit dem Titel „Zustandsautomat, kein Prompt“ und vier Zustandsprüfungen: ob das Minimum für das aktuelle Thema erreicht ist, ob das Maximum für irgendein Thema überschritten ist, ob sich die Gesamtzahl der Obergrenze von 15 Fragen nähert, ob die Antwort des Nutzers > 20 Wörter hat. Der Orchestrator übergibt das Gespräch an Themenagenten und bekommt Signale zurück, wenn sie fertig sind. Darunter fünf Themenagenten in einer Reihe: Engagement (Team & Unternehmen, min. 2 / max. 4), Wohlbefinden (hier wohnen die Gefühle, min. 2 / max. 4, ZUSTÄNDIG FÜR GEFÜHLE), Karriere (Fortschritt bei Zielen, min. 2 / max. 4), Leistung (Ergebnisse, min. 2 / max. 4), Erfolge (was ausgeliefert wurde, min. 2 / max. 4). Unten vergleichen zwei Karten die Ansätze: V0 Monolith (ein Agent, langer Prompt, Obergrenze in Worten; Stand, Zuständigkeit und Ablauf sind alle als Wünsche formuliert, die das Modell vergisst) gegen V1 Orchestrator + Spezialisten (jeder Agent ist Experte für ein Thema und blind für den Rest; nur der Orchestrator kennt das Ganze).",
  },
  "p-17":
    "Dasselbe Muster tauchte wieder auf: beim Setzen von Zielen, beim Verfeinern von Erfolgen, überall dort, wo die erste Versuchung „ein großer Prompt, der alles macht“ hieß.",
  "what-the-model-wanted-to-talk-about": "Worüber das Modell reden wollte",
  "p-18":
    "Das Nützlichste, was ich über KI-Produkthandwerk gelernt habe: Das Modell hat Neigungen, die sich mit Prompts allein nicht unterdrücken lassen.",
  "p-19":
    "In der Reflexion mit nur einem Agenten driftete das Gespräch immer wieder zu den Gefühlen ab, obwohl der Prompt ausdrücklich verlangte, die meisten Fragen auf die tatsächliche Arbeit des Nutzers und ihre Wirkung zu verwenden. <em>Wie fühlen Sie sich mit Ihrer Woche? Wie haben Sie sich in diesem Meeting gefühlt? Wie fühlen Sie sich damit?</em> Die Nutzer wollten das nicht, der Prompt verlangte es nicht, und das System tat es trotzdem immer weiter.",
  "p-20": "Dem Modell zu sagen, es solle aufhören, half nicht. Ich habe es versucht. Mehrmals.",
  "p-21":
    "Die Lösung war kein schärferer Prompt. Die Lösung war die Zuständigkeit. Der Agent für Wohlbefinden spricht über Gefühle; das ist seine Aufgabe. Die anderen vier Agenten dürfen das nicht. Leistung fragt nach Ergebnissen. Karriere fragt nach dem Fortschritt bei gesetzten Zielen. Engagement fragt nach der Verbindung zu Team und Unternehmen. Erfolge fragt nach dem, was ausgeliefert wurde. Keiner von ihnen darf „Wie fühlen Sie sich damit?“ fragen, denn diese Frage gehört in die Zuständigkeit eines anderen Agenten, und der Orchestrator übergibt das Gespräch, wenn es so weit ist.",
  "p-22":
    "Die Lehre, die sich verallgemeinern lässt: Wenn das Modell etwas tun will, was das Produkt nicht will, geben Sie dem unerwünschten Verhalten eine eigene Zuständigkeit und sichern Sie den Zugang dazu ab. Dem Modell zu sagen „Tu X nicht“ ist ein Wunsch. Das System so zu bauen, dass X außerhalb des Agenten, der für X zuständig ist, von der Struktur her nicht verfügbar ist, ist Gesetz.",
  "figure-4": {
    alt: "Vergleich: einen Agenten um Zurückhaltung bitten oder ihm die Fragen wegnehmen, die er nicht stellen darf.",
    description:
      "Zwei Ansätze nebeneinander. Ansatz A · Sagen: ein Agent, per Prompt zum Aufhören angehalten, mit vier durchgestrichenen Anweisungen („nicht nach Gefühlen fragen“, „auf Arbeit und Wirkung konzentrieren“, „kein ‚Wie fühlen Sie sich‘“, „bei Ergebnissen bleiben, nicht bei Emotionen“); Ergebnis: „Wie fühlen Sie sich damit?“ kam trotzdem, bei jedem Thema. Ansatz B · Zuständigkeit: fünf Agenten, nur Wohlbefinden ist für Gefühle zuständig (Wie hat sich das angefühlt?), die anderen fragen nach Team, Zielen, Ergebnissen und dem, was ausgeliefert wurde; Ergebnis: Gefühle nur, wenn Wohlbefinden an der Reihe ist, anderswo von der Struktur her nicht verfügbar. Die Karte mit der Lehre darunter: WUNSCH, dem Modell sagen „Tu X nicht“ → GESETZ, das System so bauen, dass X außerhalb des Agenten, der für X zuständig ist, nicht verfügbar ist.",
  },
  "the-reliability-layer": "Die Zuverlässigkeitsschicht",
  "p-23":
    "Die Eval-Suite liegt in <code>.github/workflows/ai-eval.yml</code>. Sie läuft jede Nacht um 2 Uhr UTC und bei jedem PR, der <code>packages/ai/**</code>, die KI-Dienste im Datenbankpaket oder den Eval-Workflow selbst berührt. Sie verwendet ein versioniertes Golden Set, führt die Evals mit <code>pnpm --filter @repo/ai test:evals</code> aus und durchsucht die Ausgabe per grep nach der Zeichenfolge <code>REGRESSION DETECTED</code>. Jede Regression lässt den Workflow fehlschlagen und hinterlässt einen Kommentar im PR. Schlägt der nächtliche Lauf fehl, alarmiert er mich über Slack.",
  "p-24":
    "Eine konkrete Regression, die die Suite in drei Monaten Betrieb gefunden hat: keine. Das sollte man ehrlich sagen.",
  "p-25":
    "Ich kann Ihnen nicht sagen, ob das daran liegt, dass meine Prompt-Änderungen nie schlecht genug waren, um eine auszulösen, dass das Golden Set nicht breit genug ist, um die feine Drift zu erkennen, die sich im großen Maßstab gezeigt hätte, oder dass die Disziplin, die Suite zu haben, von vornherein geprägt hat, wie ich über Prompt-Änderungen nachdachte. Alle drei Erklärungen sind plausibel.",
  "p-26":
    "Dank der Suite konnte ich Prompt-Änderungen mit mehr Zuversicht ausliefern, weil zwischen mir und der Produktion eine Prüfung stand, die sich ausführen ließ. Diese Zuversicht war den Bau wert, auch wenn nie etwas gemeldet wurde. Ab einer gewissen Größe kommt eine Regression. Ob dann schon ein Eval-System läuft oder erst gebaut werden muss, macht den Unterschied zwischen einer Korrektur in fünf Minuten und einer in drei Wochen.",
  "p-27":
    "Die übrigen Bausteine für Zuverlässigkeit sind kleiner, aber der Erwähnung wert. Das Vercel AI Gateway vor jeder Anfrage, für einheitliche Logs, Observability und eine einzige Stelle fürs Rate Limiting. Upstash Redis für Rate Limiting auf Anfrageebene, über das hinaus, was das Gateway leistet. Regeln für Wiederholungen pro Stufe, je nach Stufe zwei bis drei Versuche. Timeouts beim Streaming, die zwischen der Gesamtdauer der Anfrage, der Zeit bis zum ersten Stück und Stockungen zwischen zwei Stücken unterscheiden. Nichts davon ist neu; alles davon ist die langweilige Infrastruktur, die aus einer Demo ein Produkt macht.",
  "figure-5": {
    alt: "Diagramm der nächtlichen Eval-Suite, von ihren zwei Auslösern bis zu ihren Ergebnissen.",
    description:
      "Zwei Auslöser speisen die Eval-Suite: ein Cron-Job jede Nacht um 2:00 UTC (geplant, Main-Branch) und ein Pull-Request-Auslöser (bei jedem Push, Pfadfilter auf packages/ai/** und ai-eval.yml). Beide starten den Runner, pnpm --filter @repo/ai test:evals (versioniert), der eine Regressionsprüfung am Golden Set in drei Schritten ausführt: (1) Eingaben sind eingefrorene Prompts und erwartete Formen, (2) der Lauf macht echte Modellaufrufe und Gateway-Logs, (3) der Vergleich durchsucht stdout per grep nach „REGRESSION DETECTED“; bei jedem Treffer beendet sich der Runner mit exit 1. Zwei Ergebniskarten: BESTANDEN · 99 % der Läufe bleiben still (Workflow grün, kein Kommentar, kein Alarm; liefert mit Zuversicht aus, weil vor der Produktion eine ausführbare Prüfung steht); REGRESSION DETECTED löst zwei Kanäle aus (automatischer Kommentar im PR, @here-Alarm in Slack). Fußnote: 0 Regressionen in drei Monaten gefunden. Entweder waren die Änderungen nicht schlecht genug, das Golden Set ist nicht breit genug, oder die Disziplin, die Suite zu haben, hat geprägt, wie ich Änderungen machte. Alle drei Erklärungen sind plausibel.",
  },
  "what-id-take-into-another-product": "Was ich in ein anderes Produkt mitnähme",
  "p-28":
    "Die Abstraktion über Stufen. Ein Modell pro Aufgabe zu wählen ist die falsche Einheit für die Entscheidung; eine Stufe zu wählen und ihr Aufgaben zuzuordnen ist die richtige. Die Stufe fasst Latenzbudget, Umgang mit der Temperatur, Regeln für Wiederholungen und Sicherheitsgrenzen in einem einzigen Objekt zusammen, auf das der übrige Code mit Namen verweist. Neues KI-Feature, neue Zuordnung zu einer Stufe, null neue Entscheidungen über Timeouts oder Fallbacks.",
  "p-29":
    "Die Trennung in Orchestrator und Spezialisten für jedes Gespräch, das durch feste Phasen führen muss. Reflexion, Ziele setzen, Vorbereitung auf die Beurteilung, alles, was Phasen hat. Das Modell ist nicht gut darin, über lange Kontexte hinweg den Stand zu halten. Der Code ist es. Lassen Sie beide tun, worin sie gut sind.",
  "p-30":
    "Die Eval-Suite, ohne Wenn und Aber. Wer KI-Features ohne Eval-Suite baut, liefert ein Produkt aus, dessen Qualität sich nicht messen lässt. Schon ein kleines Golden Set mit Regressionserkennung im PR reicht für den Anfang; die Disziplin, es laufen zu lassen, vergrößert das Set mit der Zeit.",
  "p-31":
    "Die langweilige Observability. AI Gateway, Anfrage-Logs, Kostenverfolgung, Rate Limiting. Nichts davon sieht in einem Portfolio nach KI-Produkthandwerk aus. Alles davon sorgt dafür, dass sich das KI-Produkt wie ein Produkt verhält und nicht wie eine Demo.",
  "the-meta-point": "Worum es im Kern geht",
  "p-32":
    "KI-Produktarbeit hat drei Schichten, die gern vermischt werden. Da ist die Modellschicht, in der es darum geht, welches Modell, welche Temperatur, welches Budget. Da ist die Orchestrierungsschicht, in der es darum geht, was das Modell entscheidet und was der Code. Da ist die Zuständigkeitsschicht, in der es darum geht, worüber jeder Agent sprechen darf.",
  "p-33":
    "Der Fehler, den ich anfangs gemacht habe und den ich anderswo oft sehe: alle drei mit Prompts zu lösen. Bessere Prompts, längere Prompts, schlauere Prompts. Über einen bestimmten Punkt hinaus funktioniert nichts davon, weil das Modell nie der richtige Ort war, um harte Vorgaben festzuschreiben, Zustandsautomaten zu definieren oder Gebiete abzugrenzen.",
  "p-34":
    "Die richtige Arbeitsteilung: Das Modell entscheidet über die Sprache, der Code über den Ablauf, die Zuständigkeit über das Gebiet. Sind diese drei Schichten einmal getrennt, sind die Neigungen des Modells keine Probleme mehr, sondern Eigenschaften, um die Sie herum gestalten.",
  "figure-6": {
    alt: "Diagramm, das die Zuverlässigkeit von KI in drei Schichten teilt, jede mit eigenem Werkzeug.",
    description:
      "Eine Kopfzeile stellt DER FEHLER (alle drei mit Prompts lösen: besser, länger, schlauer) und DIE RICHTIGE TEILUNG (drei Schichten, drei Orte, drei verschiedene Werkzeuge) gegenüber. Darunter drei Schichten übereinander. Schicht 01, Modellschicht (entscheidet über die Sprache): Welches Modell? Welche Temperatur? Welches Budget? Falsch: nach Bauchgefühl wählen, wechseln, wenn Beschwerden über die Latenz kommen. Richtig: Die Stufe bestimmt Budget + Temperatur + Wiederholungen; die Aufgabe kommt nach Latenz in eine Stufe. Schicht 02, Orchestrierungsschicht (entscheidet über den Ablauf): Was entscheidet das Modell, was der Code? Falsch: den Ablauf in einem langen Prompt festschreiben und hoffen, dass der Agent daran denkt. Richtig: Zustandsprüfungen im Code, Übergaben zwischen spezialisierten Agenten. Schicht 03, Zuständigkeitsschicht (entscheidet über das Gebiet): Worüber darf jeder Agent sprechen? Falsch: dem Modell immer wieder sagen, was es nicht tun soll. Richtig: unerwünschtes Verhalten außerhalb seiner Zuständigkeit von der Struktur her unmöglich machen. Ein Band darunter fasst zusammen: Das MODELL entscheidet über die Sprache · der CODE über den Ablauf · die ZUSTÄNDIGKEIT über das Gebiet.",
  },
} satisfies typeof En.aiProductCraft;
