import type * as En from "../en/work-olllo-design-system-across-web-and-native";

// The German text of this study. A machine translation of
// ../en/work-olllo-design-system-across-web-and-native.ts.
export const designSystemAcrossWebAndNative = {
  "cross-platform-consistency-is-a-systems-problem-until-its-a-platform-problem":
    "Plattformübergreifende Konsistenz ist ein Systemproblem, bis sie ein Plattformproblem ist",
  "p-1":
    "Was ich beim Versuch gelernt habe, drei Oberflächen ohne Designteam konsistent zu halten. Warum Komponentenbibliotheken im KI-Zeitalter nicht mehr reichen. Und ein Plädoyer für das, was ich stattdessen bauen würde, wenn mir das nächste Mal jemand ein leeres Monorepo und einen Claude-API-Schlüssel in die Hand drückt.",
  opening: "Einstieg",
  "p-2":
    "Plattformübergreifende Konsistenz ist ein Systemproblem, bis sie ein Plattformproblem ist. Das ist die Kurzfassung dessen, was ich gelernt habe, als ich die drei Oberflächen von olllo visuell stimmig halten wollte.",
  "p-3":
    "Die lange Fassung geht zwei Schichten tief, und die Fallstudie muss durch beide. Die erste Schicht ist die Arbeit selbst: shadcn/ui als Basis für die Primitives, NativeWind, um die Tailwind-Syntax in die mobile Expo-App zu bringen, eine Komponentenhierarchie in vier Schichten, durchgesetzt durch die Verfassung des Projekts, ein Next.js-Manifest, das die Web-App als PWA installierbar macht. Die zweite Schicht ist die Erkenntnis, dass das, was ich hatte, kein Designsystem war. Es war eine Komponentenbibliothek, auf deren Paket „Designsystem“ stand.",
  "p-4":
    "Diese Unterscheidung war auf nützliche Weise unbequem. Ich hatte vor olllo vier Designsysteme gebaut (eines für Angular, eines mit Web Components, eines für React und eines auf Basis von Chakra UI), und die Lehre war bei allen dieselbe. Die Komponenten sind nicht das System. Die Muster sind es. Die Anleitung, wie ein Button, ein Header und ein Abschnitt zusammenspielen, wenn sie gemeinsam auftreten, ist es. Die Tokens für Farbe, Abstand, Schriftgrößen und Bewegung sind es. Der Vertrag zur Barrierefreiheit ist es. Die Visualisierungsschicht, in der auch jemand ohne Engineering-Hintergrund sieht, was das System hervorbringt, ist es. Eine Komponentenbibliothek ist eine Zutat. Ein Designsystem ist das Rezept.",
  "p-5":
    "Das wusste ich von Anfang an. Ich baute trotzdem eine Komponentenbibliothek, nannte sie Designsystem und machte weiter. Dann begann die KI, meine Komponenten zusammenzusetzen, und die Lücke zwischen dem, was ich hatte, und dem, was ich brauchte, wurde unüberhörbar.",
  "what-i-actually-built": "Was ich wirklich gebaut habe",
  "p-6":
    "<code>packages/design-system</code> sieht von außen wie ein Designsystem aus. Innen ist es eine gut sortierte Komponentenbibliothek:",
  "p-7":
    "Darunter: shadcn/ui im New-York-Stil, neutrale Grundfarbe, CSS-Variablen fürs Theming, lucide für Icons und eine Komponentenfamilie aus kibo-ui, eigens für die Chat- und KI-Oberflächen dazugeholt. Die mobile App nutzt über NativeWind dasselbe Vokabular an Tailwind-Klassen, mit einer eigenen <code>tailwind.config.ts</code>, die die Web-Konfiguration spiegelt, wo sie kann. Die PWA ist die Next.js-App mit einem Manifest in <code>apps/app/app/manifest.ts</code>. „Drei Oberflächen“ ist also ehrlich, aber die dritte ist eine verpackte zweite.",
  "p-8":
    "Wo eine Komponente liegt, regelt die Hierarchie in vier Schichten aus der Verfassung des Projekts: Primitives des Designsystems, App-weit geteilte Komponenten, Komponenten der Layout-Shell und Komponenten einer Feature-Route. Diese Hierarchie kam im Projekt einer echten Dokumentation von Mustern am nächsten, und sie ist über Speckit dokumentiert und durchgesetzt (<a1>Kultur als Code</a1> beschreibt das).",
  "figure-1": {
    alt: "Diagramm der vier Komponentenschichten, von Primitives im Designsystem bis zu Feature-Komponenten.",
    description:
      "Vier gestapelte Schichten der Komponentenhierarchie: Schicht 01 Primitives des Designsystems in packages/design-system/components/ui/, Schicht 02 App-weit geteilte, zusammengesetzte Primitives, Schicht 03 Seitenrahmen der Layout-Shell, Schicht 04 Komponenten einer Feature-Route, beschränkt auf eine einzige Route.",
    caption:
      "Die Hierarchie in vier Schichten aus der Verfassung des Projekts. Die Grenze, die jede Schicht durchsetzt, ist die einzige formale Dokumentation von Mustern, die das System hat.",
  },
  "p-9":
    "Was in diesem Bild fehlt, gemessen an jedem der vier Designsysteme, an denen ich zuvor gearbeitet hatte, ist alles, was aus einer Komponentenbibliothek ein Designsystem macht: dokumentierte Kompositionsmuster (wann eine Card, wann ein Item, wann ein Field, und was sie enthalten sollen), Tokens und Richtlinien für Bewegung, ein klar festgelegter Vertrag zur Barrierefreiheit über das hinaus, was shadcn mitbringt, eine Visualisierungsschicht, die Muster zeigt statt einzelner Komponenten, und ein Ort, an dem jemand ohne Engineering-Hintergrund das Ergebnis des Systems prüfen kann, ohne Code zu lesen.",
  "p-10":
    "Nichts davon habe ich gebaut. Ich lieferte mit dem aus, was für einen einzelnen Engineer gut genug war, der Komponenten von Hand oder per Prompt zusammensetzt, und die Fallstudie unten zeigt, was diese Entscheidung gekostet hat.",
  "figure-2": {
    alt: "Ein Kasten voller Komponenten mit Pfeilen zu offenen Fragen nach Tokens, Mustern und Barrierefreiheit.",
    description:
      "Eine gut sortierte Komponentenbibliothek: 50+ Primitives aus shadcn/ui in einem Kasten, gestrichelte Pfeile zeigen nach außen auf unbeantwortete Fragen zu Tokens, Mustern und dem Vertrag zur Barrierefreiheit.",
  },
  "figure-3": {
    alt: "Diagramm von Komponenten, umgeben von den Schichten, die sie begrenzen; ausgeliefert sind nur die Komponenten.",
    description:
      "Komponenten und die Schichten, die sie begrenzen: Tokens, Muster, Barrierefreiheit und Visualisierung, verbunden um einen Knoten „Komponenten“ in der Mitte. Nur dieser Knoten ist als tatsächlich ausgeliefert markiert.",
  },
  "what-shadcn-ui-gave-me-and-what-it-didnt": "Was shadcn/ui mir gab und was nicht",
  "p-11":
    "shadcn/ui war für olllo die richtige Schicht an Primitives, zu dem Zeitpunkt, als olllo gebaut wurde. Die Flexibilität ist echt (jede Komponente liegt in der eigenen Codebasis, anpassbar bis auf die Datei), die Breite zählt (50+ UI-Primitives, und die Chat- und KI-Komponenten von kibo-ui sparten mir allein bei den Assistenten-Oberflächen Wochen), und die Integration mit Tailwind und den KI-Werkzeugen darum herum war Anfang 2026 unerreicht.",
  "p-12":
    "Es ist aber kein Designsystem. Nichts an shadcn/ui sagt Ihnen, wann Sie für eine Liste von Erfolgen eine <code>Card</code>, ein <code>Item</code> oder ein <code>Field</code> nehmen sollen. Nichts daran beschränkt die Größe eines Buttons auf das Muster für den Seitenkopf. Nichts daran dokumentiert Komposition. Die Bibliothek gibt Ihnen Komponenten und geht aus dem Weg. Genau das macht sie nützlich, und genau deshalb reicht sie als einziges Artefakt an der Stelle des Designsystems nicht aus.",
  "p-13":
    "Würde ich shadcn/ui wieder wählen? Nein. Die Rechnung hat sich seit dem Start von olllo in zwei Punkten verschoben, und beide sprechen dafür, etwas Eigenes zu bauen.",
  "p-14":
    "Der erste Punkt ist, was ich gewichte. Langfristige Stabilität ist mir heute wichtiger als damals. shadcn legt Komponenten in Ihre Codebasis, die Ihnen gehören, und das ist gut, aber die Konventionen darum herum bewegen sich ständig. Tailwind hat seinen eigenen Zyklus von Versionen, die mit den alten brechen. Die Kombination aus NativeWind und Tailwind auf der mobilen Seite bringt ein weiteres bewegliches Teil dazu. Ein eigenes System hat eine einzige Fläche, auf der es stabil sein muss: den Code, den ich geschrieben habe, ohne Versionskonflikte zwischen Schichten und ohne fremde Konventionen, die sich unter mir weiterentwickeln.",
  "p-15":
    "Der zweite Punkt ist, was KI inzwischen kann. „Von Grund auf bauen“ war zu Beginn von olllo so langsam, dass es nicht infrage kam, weil eigene Designsysteme monatelange, gleichförmige Gerüstarbeit bedeuten. Die Hilfe durch KI ist so viel besser geworden, dass dieselbe Arbeit heute deutlich schneller geht. Der eigene Bau, der neben der Produktarbeit nicht machbar war, ist heute machbar und würde mich langfristig besser dastehen lassen als der Griff zu shadcn.",
  "p-16":
    "Unterm Strich: shadcn war richtig für den Punkt, an dem ich stand. Die Abwägung hat sich geändert. Das nächste System, das ich baue, wird mir von Anfang bis Ende gehören, und KI wird den Bau beschleunigen, statt dass eine fremde Bibliothek meine Abhängigkeit beschleunigt.",
  "the-ai-composition-problem": "Das Kompositionsproblem der KI",
  "p-17":
    "Der deutlichste Moment, den ich für diese Fallstudie habe, ist klein, konkret und kehrt immer wieder.",
  "p-18":
    "Das übliche SaaS-Muster für den Seitenkopf: links ein Titel, darüber optional ein Seitenpfad, ganz rechts ein primärer Button. Im angemeldeten Bereich von olllo taucht dieses Muster in jeder Listenansicht und den meisten Detailansichten auf: Erfolge, Ziele, Reflexionen, Einstellungen, überall. Der Button ganz rechts ist die Hauptaktion der Seite: <em>Neuer Erfolg</em>, <em>Ziel hinzufügen</em>, <em>Reflexion starten</em>. Für diesen Button gibt es eine einzige maßgebliche visuelle Form, und abweichen sollte sie nie.",
  "p-19":
    'Über achtunddreißig nummerierte Features hinweg renderte die KI diesen Button mal als <code>size="default"</code> und mal als <code>size="sm"</code>. Nicht weil der Prompt nach Abweichung verlangte. Nicht weil ich Abweichung wollte. Das Modell wählte eine Größe, oft die richtige, manchmal eine kleinere, und es ließ sich nicht verlässlich vorhersagen, welche.',
  "p-20":
    "Ich baute Sicherungen ein. Konventionen für Komponenten in CLAUDE.md. Beispiele in der nächstgelegenen Spec-Datei. Eine Notiz in der Verfassung. Einschränkungen auf Typebene, wo ich sie unterbringen konnte. Die Abweichungen kamen weiter.",
  "figure-4": {
    alt: "Zwei Seitenköpfe aus olllo, deren Buttons verschieden groß sind.",
    description:
      "Zwei Seitenköpfe aus der olllo-App nebeneinander: links Erfolge mit size=default (36px), rechts Ziele mit size=sm (28px), beide aus demselben maßgeblichen Muster gerendert.",
    caption:
      "Die Abweichung, die Nutzer spüren, ohne sie zu benennen. Die Komponentenbibliothek lässt sie zu; das Designsystem, das sie hätte verhindern sollen, gibt es nicht.",
  },
  "p-21": "Die Diagnose hat zwei Teile.",
  "p-22":
    "Der erste Teil ist ein Versagen der Komponentenbibliothek. Die Komponente <code>Button</code> von shadcn nimmt eine Prop <code>size</code> mit den Werten <code>default</code>, <code>sm</code>, <code>lg</code> und <code>icon</code> entgegen, und <em>das Muster für den Seitenkopf steckt nicht in der Komponente</em>. Es gibt keine <code>Button</code>-Variante namens <code>pageHeaderPrimary</code>, die auf die maßgebliche Größe festgelegt ist. Die Komponentenbibliothek ist zu Recht allgemein und zu Unrecht stumm, was das Muster angeht.",
  "p-23":
    'Der zweite Teil betrifft die KI, und er ist neu. Wer als Solo-Entwickler Komponenten von Hand zusammensetzt, mit einer Komponentenbibliothek und ohne Designsystem, bleibt über die Zeit einigermaßen konsistent, weil seine Hände ein Gedächtnis haben, das dem Dateisystem fehlt. Wer als Solo-Entwickler Komponenten mit einem KI-Assistenten zusammensetzt, hat von diesem Gedächtnis der Hände nichts. Der Assistent hat jedes Mal, wenn er einen Seitenkopf erzeugt, eine Meinung zur Buttongröße, und diese Meinung driftet. Der Prompt von heute ergibt <code>size="default"</code>. Der Prompt von nächster Woche ergibt ohne relevante Änderung am Kontext <code>size="sm"</code>. Das Modell liegt nicht falsch; das Modell zieht die richtigen Schlüsse aus einer Bibliothek, die die Wahl nicht einschränkt.',
  "p-24":
    "Das ist kein Problem von shadcn. Es ist ein Problem der ganzen Kategorie. Komponentenbibliotheken gingen davon aus, dass ein Entwickler für Konsistenz sorgt. Mit KI im Spiel trifft der Assistent die Entscheidungen über die Komposition, und eine Bibliothek, in der keine Muster stecken, wird uneinheitlich zusammengesetzt.",
  "p-25":
    "Das KI-Zeitalter verschiebt das Designsystem von <em>nützlich</em> zu <em>notwendig</em>. Ohne eines ist jeder Prompt eine kleine Wette darauf, ob sich das Modell erinnert, wie Konsistenz in Ihrem Projekt aussieht. Manche dieser Wetten gehen auf. Genug davon gehen so schlecht aus, dass aufmerksame Leser die Inkonsistenz spüren, auch wenn sie sie nicht benennen können.",
  "p-26":
    "Dieses Gefühl meinen Nutzer, wenn sie sagen, ein Produkt fühle sich irgendwie nicht richtig an, ohne auf etwas Bestimmtes zeigen zu können. So fühlt sich ein inkonsistentes System an, und Komponentenbibliotheken können das allein nicht verhindern.",
  "why-flexibility-is-the-cost": "Warum Flexibilität der Preis ist",
  "p-27":
    "Die tiefere Lesart gilt für jede flexible Komponentenbibliothek, auf der ein konsistentes Produkt aufbauen soll, nicht nur für shadcn oder Tailwind.",
  "p-28":
    "Je flexibler die Bibliothek, desto mehr Varianten stehen einem KI-Assistenten bei jedem Prompt zur Wahl. Jede Prop, jede Variante, jede Größe, jede Klasse für Abstände ist ein Freiheitsgrad für das Modell. Eine Bibliothek mit fünf Buttongrößen erzeugt mehr visuelle Abweichung als eine mit zwei. Eine Bibliothek, in der Cards alles enthalten dürfen, erzeugt mehr Abweichung als eine mit einem strengen Slot-Muster. Eine Bibliothek, in der ein Außenabstand jede von zwanzig Tailwind-Klassen sein kann, erzeugt mehr Abweichung als eine mit drei festgelegten Abstands-Tokens.",
  "figure-5": {
    alt: "Liniendiagramm: Je mehr Freiheit eine Bibliothek gibt, desto inkonsistenter wirkt das Produkt.",
    description:
      "Ein Liniendiagramm trägt die wahrgenommene Inkonsistenz gegen die Freiheitsgrade der Bibliothek auf. Die Linie für von Menschen Zusammengesetztes steigt sanft von niedrig auf mittel; die Linie für von KI Zusammengesetztes verläuft bei einem eng begrenzten System gleichauf, steigt im Bereich von shadcn/Tailwind aber steil an und erreicht bei voller Flexibilität „hoch“.",
    caption:
      "Bei der KI-Komposition wird aus Flexibilität viel schneller Inkonsistenz als bei Menschen. Der Umschlag liegt ungefähr bei den Freiheitsgraden von shadcn/Tailwind.",
  },
  "p-29":
    "Genau deshalb lieben die Leute shadcn und Tailwind. Die Flexibilität ist das Feature. Vor der KI ließ sie Solo-Entwickler schnell ausliefern und alles anpassen. Im Zeitalter der KI-Werkzeuge sorgt dieselbe Flexibilität dafür, dass v0, Lovable, Bolt und ähnliche Generatoren überhaupt funktionieren: Das Modell kann fast jeden Prompt erfüllen, weil sich die Primitives darunter zu fast jedem Ergebnis zusammensetzen lassen.",
  "p-30":
    "Dieselbe Eigenschaft, die eine Bibliothek gut für KI-Werkzeuge macht, die bauen, macht sie schlecht für KI-Werkzeuge, die innerhalb eines bestehenden Produkts komponieren. Wenn das Ziel eine UI mit klarer Haltung ist, die sich über mehr als vierzig Oberflächen hinweg gleich anfühlt, ist Flexibilität der Feind. Die besten Designsysteme sind die mit den meisten Einschränkungen: ein richtiger Weg, einen Seitenkopf zu rendern, ein richtiger Weg, eine Card anzuordnen, ein richtiger Weg, die Abstände in einem Formular zu setzen. Durch Einschränkungen bleibt das System über Hunderte von Kompositionen hinweg das System.",
  "figure-6": {
    alt: "Zwei Karten vergleichen, was Baumodus und Kompositionsmodus von einer Komponentenbibliothek brauchen.",
    description:
      "Zwei Karten mit den Aufschriften BAUMODUS (v0, Lovable, Bolt: Dank Flexibilität kann das Modell jeden Prompt erfüllen) und KOMPOSITIONSMODUS (innerhalb eines Produkts mit klarer Haltung: Flexibilität ist die Quelle der Drift), unter der Überschrift „Dieselbe Eigenschaft, die eine Bibliothek gut für Werkzeuge macht, die bauen, macht sie schlecht für Werkzeuge, die innerhalb eines bestehenden Produkts komponieren.“",
    caption:
      "Baumodus und Kompositionsmodus verlangen von denselben Primitives gegensätzliche Eigenschaften.",
  },
  "p-31":
    "shadcn und Tailwind sitzen für das Ziel der Konsistenz genau am falschen Ende dieses Spektrums. Das ist keine Kritik an den Bibliotheken; es ist die Einsicht, dass dieselben Primitives in zwei Modi (schnell etwas bauen oder in etwas Bestehendem konsistent komponieren) gegensätzliche Eigenschaften brauchen.",
  "the-platform-problem-reveals-itself": "Das Plattformproblem zeigt sich",
  "p-32":
    "Selbst wenn jede Komponente in der ganzen Codebasis vollkommen konsistent gewesen wäre, wäre plattformübergreifende Konsistenz stellenweise immer noch das falsche Ziel gewesen.",
  "p-33":
    "Mit NativeWind konnte ich die Syntax der Tailwind-Klassen in die mobile Expo-App mitnehmen, und das Styling war dadurch billig zu schreiben. Was es nicht mitnahm, waren die Konventionen der Plattform. iOS-Nutzer erwarten, dass ein Sheet mit einer bestimmten Easing-Kurve von unten hereingleitet, sich mit einer bestimmten Geste schließen lässt und die systemeigenen Konventionen für Unschärfe und Tiefe nutzt. Android-Nutzer erwarten andere Standards. Wer im Web unterwegs ist, erwartet weder das eine noch das andere. Nichts davon übersetzen Tailwind-Klassen; sie übersetzen visuelle Eigenschaften.",
  "p-34":
    "Das Ergebnis war eine mobile App, die auf Pixelebene zur Web-App passend <em>aussah</em> und sich in der Hand leicht daneben <em>anfühlte</em>. Nicht kaputt. Nicht unbenutzbar. Aber auf die feine Art falsch, die native Entwickler in einer Sekunde erkennen und die Apps mit Übersetzungsschicht nie ganz loswerden.",
  "p-35":
    "<a2>Solo-Architektur</a2> beschreibt im Detail, warum ich Expo insgesamt überdenke. Aus Sicht des Designsystems geht es um etwas Bestimmtes: Das Ziel der plattformübergreifenden Konsistenz war im Rückblick für die halbe Fläche das falsche. Native iOS-Nutzer haben nichts von einem Button, der genauso aussieht wie sein Gegenstück im Web. Sie haben etwas von einem Button, der das iOS-eigene Verhalten beim Drücken, haptisches Feedback und das plattformtypische visuelle Gewicht nutzt. Die plattformübergreifende Konsistenz, die ich schützte, schützte niemanden.",
  "p-36":
    "Im Rückblick wäre die richtige Sicht: Es gibt Flächen, auf denen plattformübergreifende Konsistenz ein Feature ist (Marke, Text, Markenfarbe), und Flächen, auf denen sie eine Last ist (Interaktionsmuster, Übergänge, Gestenvokabular). Ein Designsystem, das zwischen diesen Flächen nicht unterscheidet, macht beide falsch.",
  "the-storybook-gap": "Die Storybook-Lücke",
  "p-37":
    "Komponentenbibliotheken brauchen eine Visualisierungsschicht. Storybook ist in der React-Community die Standardantwort, und Storybook bringt seine eigene Reibung mit.",
  "p-38":
    "Am schlimmsten ist die Kompatibilität der Versionen. Große Versionssprünge machen Storys kaputt, manchmal ohne Meldung. Die Add-on-Ökosysteme hinken dem Takt der Kernversionen hinterher. Der Umstieg von CSF 2 auf CSF 3 war nicht umsonst zu haben. Ein Monorepo, in dem Storybook gegen eine App mit Next.js 16 und ein eigenes Designsystem auf Basis von Vite läuft, hat mindestens drei Stellen, an denen Versionen uneins sein können, und manchmal sind sie es.",
  "p-39":
    "Ich lieferte Storybook in <code>apps/storybook</code> aus, weil die Alternative gar keine Visualisierungsschicht gewesen wäre. Ich habe es nicht so aktiv gepflegt wie den Rest des Monorepos. Storys und Komponenten liefen auseinander. Manche wurden bei jedem Storybook-Upgrade neu geschrieben. Am Ende des Projekts war Storybook ein Friedhof halb wahrer Dokumentation, und das ist in einer bestimmten Hinsicht schlimmer als keine Dokumentation: Wer es liest, vertraut einem halb wahren Storybook genauso wie einem vollständigen und wird in die Irre geführt.",
  "p-40":
    "Die Lehre ist nicht, dass Storybook schlecht ist. Storybook löst ein echtes Problem, und Anfang 2026 gibt es keine offensichtlich bessere Antwort. Die Lehre ist: Eine Visualisierungsschicht als eigenes Stück Infrastruktur mit eigenem Upgrade-Zyklus, eigenem Add-on-Katalog und eigener Konfiguration ist ein struktureller Fehler, den die Branche noch nicht korrigiert hat.",
  "p-41":
    "Ein Designsystem, das den Namen verdient, sollte für seine Visualisierung kein eigenes Framework mit eigenen Brüchen verlangen. Komponenten, Muster, Tokens, Tests zur Barrierefreiheit und visuelle Dokumentation sollten in einem System leben, das gemeinsam aktualisiert wird.",
  "what-id-take-into-another-product": "Was ich in ein anderes Produkt mitnähme",
  "p-42":
    "Die Schicht der Primitives selbst bauen, mit Hilfe von KI, statt zu shadcn/ui zu greifen. Der eigene Bau ist heute machbar, wie er es zu Beginn von olllo nicht war. Langfristige Stabilität (jede Komponente, jedes Token, jedes Muster gehört mir, ohne Versionskonflikte zwischen Schichten) ist mir heute mehr wert als der Vorsprung am ersten Tag, den shadcn verschaffte.",
  "p-43":
    "Die Komponentenbibliothek als eine Zutat behandeln, nicht als das ganze System. Kompositionsmuster ausdrücklich dokumentieren, an einem Ort, den KI-Assistenten in jeder Sitzung lesen. CLAUDE.md ist so ein Ort; eine reichere Version wäre eine <code>patterns.md</code> pro Paket, mit konkreten Beispielen dafür, wie gute Komposition aussieht und was zu vermeiden ist.",
  "p-44":
    "Plattformübergreifende Konsistenz von plattformübergreifender Übersetzung unterscheiden. Marke und Identität sollten auf allen Oberflächen konsistent sein. Interaktionsmuster sollten den Konventionen der Plattform folgen. Nehmen Sie die Tailwind-Syntax auf alle Oberflächen mit, wenn es hilft, aber tun Sie nicht länger so, als wäre das Ergebnis überall dasselbe Produkt.",
  "p-45":
    "Auf Storybook verzichten, solange sich an seiner Pflege nichts Grundlegendes ändert. Nutzen Sie eine kleinere, enger gefasste Lösung (eine einzige Doku-Route im Paket des Designsystems, aus echtem Code erzeugt, beim Build aktualisiert), bis die Branche eine einheitliche Visualisierungsschicht hervorbringt, die nicht von allein kaputtgeht.",
  "p-46":
    "Was ich überhaupt nicht mitnehmen würde, ist der unausgesprochene Glaube, dass Komponentenbibliothek plus Tokens ein Designsystem ergibt. Das tut es nicht, und das nächste Produkt, das ich baue, wird damit vom ersten Tag an ehrlich umgehen.",
  "the-future-id-build-toward": "Worauf ich hinbauen würde",
  "p-47":
    "Die Zukunft von Designsystemen im KI-Zeitalter ist ein einziges integriertes System, kein Stückwerk aus getrennten.",
  "p-48":
    "Wer heute solo verantwortungsvoll arbeitet, klebt mehrere Teile zusammen: eine Bibliothek mit Primitives, eine Token-Schicht, getrennte Tests zur Barrierefreiheit, Dokumentation der Muster in CLAUDE.md oder Ähnlichem, Storybook für die visuelle Prüfung, eine Bibliothek für Bewegung und das Gedächtnis der eigenen Hände, das alles zusammenhält. Jedes Teil hat seinen eigenen Upgrade-Zyklus und seine eigene Art zu veralten. In den Ritzen dazwischen komponiert die KI inkonsistent.",
  "figure-7": {
    alt: "Liste der sieben getrennten Teile, aus denen ein Designsystem heute besteht.",
    description:
      "Eine zweispaltige Liste der sieben Teile, die zusammengeklebt heute ungefähr ein Designsystem ergeben: Bibliothek mit Primitives (shadcn/ui), Token-Schicht (Tailwind-Konfiguration), Tests zur Barrierefreiheit (getrennt), Dokumentation der Muster (CLAUDE.md), Visualisierung (Storybook), Bibliothek für Bewegung (getrennt), Gedächtnis der Hände (der Entwickler). Fußzeile: 7 Upgrade-Zyklen · 7 Arten zu veralten.",
    caption:
      "Sieben Teile, sieben Upgrade-Zyklen. In den Ritzen dazwischen komponiert die KI inkonsistent.",
  },
  "p-49":
    "Das System, das ich bauen würde, würde all das in einer einzigen Quelle der Wahrheit vereinen, die Menschen wie KI-Assistenten lesen und achten können:",
  "list-1": [
    "Komponenten, Tokens und Muster in einem Paket, gemeinsam versioniert",
    "Kompositionsmuster als Typen ausgedrückt, sodass die KI die Einschränkung sieht und der Mensch die Demonstration",
    "Verträge zur Barrierefreiheit in den Komponententypen verankert, nicht nachträglich getestet",
    "Eine eingebaute Visualisierungsschicht aus derselben Quelle wie die Komponenten, ohne eigenes Storybook, das auseinanderdriften kann",
    "Eine Schicht, die Muster durchsetzt und „falsche Größe für diesen Kontext“ so abfängt, wie TypeScript „falscher Typ für dieses Argument“ abfängt",
  ],
  "p-50":
    "Die Teile gibt es heute in Bruchstücken. Sie zusammenzunähen ist das, wonach das KI-Zeitalter verlangt. Jemand wird es bauen, denn der Preis dafür, es nicht zu haben, wächst mit jedem Prompt, der einem Produkt, das sich stimmig anfühlen soll, eine kleine Inkonsistenz hinzufügt.",
  "figure-8": {
    alt: "Konzentrische Ringe von Tokens bis Visualisierung, gemeinsam unter einer Version ausgeliefert.",
    description:
      "Konzentrische Ringe, von innen nach außen beschriftet: Tokens (eine Quelle), Komponenten, Bewegung, Barrierefreiheit, Muster, Visualisierung, alle umschlossen von einem gestrichelten Bogen mit der Aufschrift „eine Version · gemeinsam ausgeliefert“ und einer einzigen Versionsnummer darunter.",
    caption:
      "Das System, das das KI-Zeitalter braucht. Eine Quelle der Wahrheit, eine Version, ein Ort, an dem Menschen wie Assistenten lernen, wie Konsistenz in diesem Produkt aussieht.",
  },
  "where-this-leaves-us": "Wo wir damit stehen",
  "p-51":
    "Im KI-Zeitalter ist ein Designsystem für Produkte, die sich stimmig anfühlen wollen, keine optionale Infrastruktur mehr. Die Entscheidungen über die Komposition fallen, ob das System sie festschreibt oder nicht; die Frage ist, ob sie mit Einschränkungen fallen oder mit Drift.",
  "p-52":
    "Komponentenbibliotheken lösten ein echtes Problem in einer Zeit, in der Entwickler komponierten. Diese Zeit hat sich unter unseren Füßen verändert, und die Bibliotheken haben nicht aufgeholt. Die Disziplin für den Übergang (ausdrückliche Kompositionsmuster an Orten, die die KI liest, Konsistenz als Vertrag behandeln statt als Hoffnung, die Flächen, auf denen Konsistenz hilft, von denen unterscheiden, auf denen sie schadet) ist die Arbeit, mit der wir die Lücke überbrücken, bis die Branche ein System hervorbringt, das sie schließt.",
  "p-53":
    "Was ich für olllo gebaut habe, war das Beste, was ich solo in der Zeit ausliefern konnte, die ich hatte. Was ich beim Bauen gelernt habe, ist die interessantere Hälfte dieser Fallstudie und der Teil, den ich in alles mitnehmen würde, was ich als Nächstes baue.",
} satisfies typeof En.designSystemAcrossWebAndNative;
