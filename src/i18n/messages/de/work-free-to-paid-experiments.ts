import type * as En from "../en/work-free-to-paid-experiments";

// The German text of this study. A machine translation of ../en/work-free-to-paid-experiments.ts.
export const freeToPaidExperiments = {
  "the-problem": "Das Problem",
  "p-1":
    "Kunden mit kostenlosem Tarif wechselten nicht in einen Bezahltarif, selbst wenn sie die Limits ihres Tarifs erreichten. Wahrscheinlich wussten sie nicht, was ihnen entging. Features, die es nur in Bezahltarifen gab, waren weder im Produkt noch auf der Marketing-Website als solche gekennzeichnet.",
  "p-2":
    "Daraus ergaben sich zwei Ideen, die ich testen wollte. Den Leuten zeigen, wie nah sie an ihren Limits waren, oder ihnen zeigen, was ein Bezahltarif zusätzlich bietet.",
  "the-one-i-pulled": "Der Test, den ich stoppte",
  "p-3":
    "Die Nutzungsbalken zeigten Profile, E-Mails und SMS eines kostenlosen Tarifs im Verhältnis zu seinen Limits. Jeder Balken war unter 75 % Nutzung blau, ab 75 % gelb und ab 95 % rot. Der Test startete am 21. August 2024.",
  "p-4":
    "Die ersten Zahlen waren schlecht. Der Effekt auf die 7-Tage-Conversion war tendenziell negativ. Der Effekt auf die Aktivierung war statistisch signifikant negativ. Aktivierung misst, wie viele Leute innerhalb von 7 Tagen nach der Registrierung die Einrichtung abschlossen und eine festgelegte Zahl von Kampagnen verschickten.",
  "p-5":
    "Ich traf die Entscheidung, den Test vorzeitig zu beenden, gemeinsam mit dem Produktmanagement und Product Analytics. Er endete am 6. September und wurde nicht ausgerollt. Eine Messung über die volle Laufzeit wäre sauberer gewesen. Sie hätte den Kunden aber auch weiter eine Änderung gezeigt, die die Aktivierung senkte, also verzichtete ich auf die saubere Messung.",
  "the-one-that-worked": "Der Test, der funktionierte",
  "p-6":
    "Die zweite Idee war eine Karte, die auflistete, was ein Bezahltarif zusätzlich bietet: höhere Limits, Klaviyo AI, kein Klaviyo-Branding und Support per E-Mail und Chat. Unter der Liste saß ein Button „Jetzt upgraden“. Die Karte ging am 1. Juli 2024 live, einen Monat früher als geplant.",
  "p-7":
    "Bei neuen Konten stieg die Conversion innerhalb von 7 Tagen nach der Registrierung von 3,95 % auf 4,50 %, Stand 7. August 2024.",
  "what-the-lift-cost": "Was der Anstieg kostete",
  "p-8":
    "Die Karte schickte mehr Konten in den Checkout, und die Abschlussquote im Checkout fiel relativ um 14 %. Wegen des Effekts auf die Aktivierung riet Product Analytics davon ab, die Karte unverändert zu veröffentlichen. Wir beschränkten den Release auf kostenlose Konten mit 250 oder mehr Profilen, und er ging am 21. August live.",
  "p-9":
    "Der Anstieg hat auch Grenzen. Er betrifft die 7-Tage-Conversion neuer Konten. In einer späteren Auswertung betrug der Unterschied nach 28 Tagen über neue und bestehende Konten zusammen 0,21 Prozentpunkte und war statistisch nicht signifikant.",
  "what-i-decided": "Was ich entschieden habe",
  "p-10":
    "<strong>Zwei kleine Tests statt eines großen.</strong> Ein einziger Test mit drei Gruppen hätte mehr auf einmal beantwortet. Zwei Tests, jeder gegen eine Kontrollgruppe ohne Änderung, waren schneller live.",
  "p-11":
    "<strong>Einen Test, der verliert, früh beenden.</strong> Ein Experiment läuft mit echten Kunden. Sobald der Schaden klar war, war ein saubereres Diagramm das nicht wert.",
  "what-happened-next": "Wie es weiterging",
  "p-12":
    "Die Daten zeigten etwas, das wir nicht eingeplant hatten. Die Leute klickten auf die Liste der kostenpflichtigen Features auf der Karte, obwohl nichts darin ein Link war. Unser nächster Test sollte ein Fenster ergänzen, das diese Features genauer beschreibt.",
  "p-13":
    "Ich schrieb PRDs für drei Folgeexperimente. Stand Oktober 2024 hatte keines davon begonnen.",
  "what-i-would-do-next-time": "Fürs nächste Mal",
  "p-14":
    "Vor dem Start festlegen, welche Zahl einen Test stoppt und ab welchem Wert. Der gestoppte Test hat mich mehr gelehrt als der erfolgreiche. Schwer ist es, ein Experiment gleich beim ersten Mal ehrlich zu lesen, auch die Zahlen, die gegen den eigenen Entwurf sprechen.",
} satisfies typeof En.freeToPaidExperiments;
