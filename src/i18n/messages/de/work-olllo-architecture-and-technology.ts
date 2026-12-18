import type * as En from "../en/work-olllo-architecture-and-technology";

// The German text of this study. A machine translation of
// ../en/work-olllo-architecture-and-technology.ts.
export const architectureAndTechnology = {
  "solo-architecture-nine-apps-twenty-packages": "Solo-Architektur: neun Apps, zwanzig Pakete",
  "p-1":
    "Ein Gang durch das Monorepo von olllo: was gebaut wurde, was sich bewährt hat und was ich mit vier Monaten Abstand überdenken würde.",
  "figure-1": {
    alt: "Karte des olllo-Monorepos: neun Apps auf gemeinsamen Paketen in vier Familien.",
    description:
      "Das Monorepo von olllo auf einen Blick: neun deployte Oberflächen (app, api, web, mobile, email, workflows, docs, storybook, studio) auf zwanzig gemeinsamen Paketen in vier Familien: Fundament (typescript-config, next-config, database, design-system), Produktbereiche (ai, chatbot, email, payments, notifications), Querschnitt (auth, feature-flags, internationalization, rate-limit, security, storage, webhooks, observability) und Betrieb (analytics, seo, workflow-utils).",
  },
  opening: "Einstieg",
  "p-2":
    "Architektur für eine Person ist ein anderes Problem als Architektur für viele. Ein Team von zehn entwirft für Übergaben, paralleles Arbeiten und die Last der Reviews. Ein Team von einem muss für jemand anderen entwerfen: für das eigene künftige Ich, das in drei Monaten jede Entscheidung erbt und nicht mehr weiß, warum sie fiel.",
  "p-3":
    "Das Monorepo von olllo ist die Version davon, die ich ausgeliefert habe. Neun Apps, zwanzig Pakete, achtunddreißig nummerierte Features in vier Monaten. Das meiste würde ich wieder genauso bauen. Manches nicht. Diese Fallstudie ist die ehrliche Fassung von beidem.",
  "the-shape": "Der Aufbau",
  "p-4":
    "Das Repo ist ein Turborepo-Workspace auf Basis von pnpm. Die Trennung in Apps und Pakete ist das Rückgrat: Apps sind deployte Oberflächen, Pakete sind Bibliotheken, die sich zwei oder mehr Apps teilen.",
  "p-5": "Die Apps:",
  "list-1": [
    "<code>app</code>: das Produkt hinter dem Login, in dem die Nutzer arbeiten, Next.js 16 mit App Router, 112 API-Routen",
    "<code>api</code>: die Oberfläche für Webhooks, Cron und Admin, getrennt von <code>app</code> deployt (mehr dazu unten)",
    "<code>web</code>: die Marketing-Website",
    "<code>mobile</code>: der Client für iOS/Android (Expo SDK 54)",
    "<code>email</code>: die Vorschau-App von React Email",
    "<code>docs</code>, <code>storybook</code>, <code>studio</code>: interne Werkzeuge",
    "<code>workflows</code>: Hintergrundjobs, deployt als eigener Dienst",
  ],
  "p-6": "Die Pakete, gruppiert nach dem, was sie tun:",
  "list-2": [
    "Fundament: <code>typescript-config</code>, <code>next-config</code>, <code>database</code> (Prisma), <code>design-system</code> (auf Basis von shadcn/ui, mit den Einschränkungen aus <a1>Plattformübergreifende Konsistenz</a1>)",
    "Produktbereiche: <code>ai</code>, <code>chatbot</code>, <code>email</code>, <code>payments</code>, <code>notifications</code>",
    "Querschnitt: <code>auth</code> (Clerk), <code>feature-flags</code>, <code>internationalization</code>, <code>rate-limit</code>, <code>security</code>, <code>storage</code>, <code>webhooks</code> (ausgehend, auf Basis von Svix), <code>observability</code> (Sentry + Logtail)",
    "Betrieb: <code>analytics</code>, <code>seo</code>, <code>workflow-utils</code>",
  ],
  "p-7":
    "Das sind mehr Oberflächen als bei einem typischen Solo-Produkt. Der Aufbau ist Absicht: Jede App ist ein eigenes Deployment mit eigenen Aufgaben, jedes Paket ist eine Grenze, von der ich wusste, dass ich sie einmal unabhängig austauschen oder skalieren will.",
  "figure-2": {
    alt: "Raster, das zeigt, welche gemeinsamen Pakete jede der neun Apps nutzt.",
    description:
      "Ein Raster der Abhängigkeiten: Jede Zeile ist ein Paket (typescript-config, next-config, design-system, database, auth, feature-flags, internationalization, ai, chatbot, email, payments, notifications, rate-limit, security, storage, webhooks, observability, analytics, seo, workflow-utils), jede Spalte eine App (app, api, web, mobile, email, workflows, docs, story, studio). Gefüllte Zellen zeigen, welche App welches Paket nutzt. Balken in der Fußzeile zeigen die Zahl der genutzten Pakete pro App: app nutzt 18, api nutzt 14, web nutzt 8, mobile nutzt 9, email nutzt 4, workflows nutzt 7, docs nutzt 3, story nutzt 2, studio nutzt 1.",
  },
  "decisions-that-held-up": "Bewährte Entscheidungen",
  "p-8":
    "Vier Architekturentscheidungen, die ich auch in einem feindseligen Interview verteidigen würde.",
  "splitting-apps-api-from-apps-app": "<code>apps/api</code> von <code>apps/app</code> trennen",
  "p-9":
    "<code>apps/api</code> ist ein eigenes Next.js-Deployment auf einem eigenen Port (3002 in der Entwicklung). Es bedient nur eingehende Webhooks (Auth von Clerk, Zahlungen von Stripe, E-Mail von Resend), Cron-Endpunkte (Keep-alive, Drip-Mails) und eine schmale Admin-API. Die Routen für Nutzer liegen in <code>apps/app</code>, mit 112 API-Routen für Produktfeatures.",
  "p-10":
    "Die Gründe sind praktisch. Webhooks brauchen eine Signaturprüfung und keine Clerk-Session; Produktrouten brauchen genau das Gegenteil. Der BotID-Schutz sitzt auf <code>api</code>, nicht auf <code>app</code>. Ein wackliger Stripe-Handler soll die App für die Nutzer nicht lahmlegen können. Webhook-Last kommt stoßweise und von außen; Produktlast ist gleichmäßig und authentifiziert. Keiner dieser Punkte ist für sich entscheidend; erst zusammen machten sie die Trennung den Aufwand wert.",
  "p-11":
    "Der Preis ist eine zusätzliche Next.js-App, die deployt werden muss, und eine etwas kompliziertere lokale Entwicklung (die Stripe CLI leitet an Port 3002 weiter, die App läuft auf Port 3000). Der Gewinn: Ich musste nie über „Soll diese Middleware auf dem Webhook laufen?“ oder „Was, wenn dieser Cron dem Produkt die Ressourcen wegnimmt?“ nachdenken.",
  "figure-3": {
    alt: "Zwei Panels vergleichen die API-App mit der Haupt-App und zeigen, warum sie getrennt wurden.",
    description:
      "Zwei Panels übereinander. Oben: apps/api auf Port 3002, ohne Clerk-Session, mit BotID-Schutz und Signaturprüfung; eingehende Routen sind Webhooks (Stripe, Clerk, Resend, Knock, alle mit geprüfter Signatur), Crons (Keep-alive alle 5 Min., Drip stündlich) und eine schmale Admin-Oberfläche. Unten: apps/app auf Port 3000, Clerk-Session erforderlich, authentifizierte Produktoberfläche; eingehende Routen sind (authenticated)/dashboard, /reflections, /accomplishments sowie /api/* (×112), alle abgesichert durch Clerk + RLS. Unter beiden: gemeinsame Pakete, also @repo/database, @repo/auth, @repo/observability, @repo/email, @repo/payments, @repo/notifications, dazu Vercel Postgres. Vier hervorgehobene Punkte: (01) Auth-Modell: Webhook-Signaturen und Clerk-Sessions sind genaue Gegensätze. (02) Schadensradius: Ein wackliger Stripe-Handler kann das Produkt nicht lahmlegen. (03) Lastverlauf: Webhooks kommen stoßweise + von außen; das Produkt ist gleichmäßig + authentifiziert. (04) BotID: sitzt auf api, nicht auf app. Eine Stelle, an der es durchgesetzt wird.",
    caption:
      "Die vier Gründe, warum sich die Trennung lohnt, nebeneinander. Auth-Modell und Lastverlauf gehen an der Grenze sauber auseinander; Schadensradius und BotID-Durchsetzung funktionieren nur, weil es die Grenze gibt.",
  },
  "vercel-ai-gateway-as-a-universal-chokepoint": "Vercel AI Gateway als einziger Durchgang",
  "p-12":
    "Jede KI-Anfrage im System läuft über das Vercel AI Gateway. Die Konfiguration in <code>packages/ai/lib/config/model-tiers.ts</code> legt <code>enabled: true</code> fest, und es gibt keine Ausnahme. <a2>KI-Produkthandwerk</a2> beschreibt das KI-Design im Detail; aus Sicht der Architektur ist das Gateway die folgenreichste einzelne Entscheidung im ganzen KI-Bereich.",
  "p-13":
    "Eine Oberfläche für die Observability. Eine Grenze fürs Rate Limiting. Eine Schicht für die Kostenverfolgung. Eine Stelle, an der sich darunter der Anbieter wechseln lässt. Wenn Anthropic ein schnelleres Modell veröffentlicht, ist der Wechsel eine Änderung in der Konfiguration. Wenn ich wissen will, was das System gestern für KI ausgegeben hat, steht die Antwort auf einem Bildschirm. Wenn ich ein neues KI-Feature hinzufüge, fängt die Arbeit an der Observability nicht von vorn an.",
  "figure-4": {
    alt: "Diagramm von sechs Aufrufern, die über ein KI-Gateway zu den Modellanbietern gehen.",
    description:
      "Sechs Aufrufer laufen über ein Gateway: Reflexion mit mehreren Agenten (apps/app, authentifiziert), Verfeinern von Erfolgen (apps/app, Chat), Sprache → STAR-Extraktion (apps/app, Pipeline), Onboarding-Chatbot (apps/app, @repo/chatbot), Zusammenfassungen im Hintergrund (apps/workflows), Personalisierung der Drip-Mails (apps/api, Cron). Alle gehen in das Vercel AI Gateway von @repo/ai, das Observability (ein Panel), Rate Limiting (eine Grenze), Kostenverfolgung (eine Schicht) und Anbieterwechsel (Änderung in der Konfiguration) bietet. Drei Anbieter dahinter: Claude Haiku 3.5 (schnell/günstig), Claude Sonnet 4.5 (Standardstufe), Claude Opus 4.5 (tiefes Schlussfolgern).",
  },
  "single-postgres-single-prisma-schema": "Ein Postgres + ein Prisma-Schema",
  "p-14":
    "Die Datenschicht ist eine Vercel-Postgres-Instanz mit einem Prisma-Schema für alles: Nutzerdaten, Marketing-Einwilligungen, Abos, Erfolge, Reflexionen, Ziele, Kontakte, Benachrichtigungsereignisse. Keine eigene Datenbank für Marketing, keine für Auth, keine für Analytics.",
  "p-15":
    "Die Versuchung zu teilen war immer da. Jeder Bereich fühlt sich an, als verdiene er ein eigenes Schema. Ich habe nicht geteilt, weil sich die Daten verknüpfen lassen müssen. Die Marketing-Einwilligung hängt mit dem Abrechnungsstatus zusammen. Der Abschluss des Onboardings hängt mit dem Rhythmus der Reflexionen zusammen. Ob jemand Benachrichtigungen bekommt, hängt mit dem Stand der Feature-Flags zusammen. Die Datenbank zu teilen hätte Synchronisierungsarbeit ohne echten Gewinn an Isolation gebracht: dieselbe JOIN-Logik, nur über Dienste verteilt und vermutlich als eigener Event-Bus umgesetzt, nach dem niemand gefragt hat.",
  "p-16":
    "Ein Team würde diesem Standard irgendwann entwachsen. Ein Solo-Produkt erreichte nie die Größe, bei der sich die Grenzen zeigten.",
  "the-four-layer-component-hierarchy": "Die Komponenten in vier Schichten",
  "p-17": "Komponenten liegen an einem von vier Orten, festgeschrieben in der Verfassung:",
  "list-3": [
    "<code>packages/design-system/components/</code>: UI-Primitives, keine Geschäftslogik (Basis shadcn/ui + Formular-Wrapper)",
    "<code>apps/app/components/{domain}/</code>: in zwei oder mehr Features genutzt",
    "<code>apps/app/app/(authenticated)/_components/</code>: Layout-Shell (Seitenleiste, Kopfzeile, Navigation)",
    "<code>apps/app/app/(authenticated)/{feature}/_components/</code>: Komponenten einer Feature-Route",
  ],
  "p-18":
    "Der Entscheidungsbaum passt auf eine Seite der Verfassung. Neue Komponente, eine einzige Frage: Wo gehört sie hin? Die Antwort steht fest, sie wird nicht verhandelt. Es gibt einen Aufstiegspfad, wenn eine Komponente von der Feature-Route in die App-weite Schicht und weiter ins Designsystem aufrückt.",
  "p-19":
    "Warum sich das bewährt hat: Wer solo arbeitet, ist versucht, jede Komponente ins Designsystem zu befördern, weil er sie zweimal gesehen hat. Die Hierarchie zwingt einen, bis zur dritten Verwendung zu warten, und erst dann ist die Abstraktion wirklich sicher. Die meisten Komponenten bleiben in Ordnern namens <code>_components</code>, und genau dort gehören sie hin.",
  "figure-5": {
    alt: "Diagramm der vier Komponentenschichten, von Primitives im Designsystem bis zu Feature-Komponenten.",
    description:
      "Vier gestapelte Schichten der Komponentenhierarchie: Schicht 04 Komponenten einer Feature-Route (einmalige Zusammensetzungen für eine Route, in apps/app/app/(features)/.../components/), Schicht 03 Komponenten der Layout-Shell (Seitenrahmen, Navigation, Gerüste für Routen, in apps/app/components/layout/), Schicht 02 App-weit geteilte Komponenten (zusammengesetzte Primitives, über Features hinweg wiederverwendet, in apps/app/components/shared/) und Schicht 01 Primitives des Designsystems (shadcn/ui, 50+ Komponenten im eigenen Code, in packages/design-system/components/ui/).",
    caption:
      "Vier Schichten, ein Entscheidungsbaum. Neue Komponente? Eine einzige Frage: Wo gehört sie hin? Die Antwort steht fest, sie wird nicht verhandelt.",
  },
  "decisions-id-reconsider": "Was ich überdenken würde",
  "expo-for-mobile": "Expo für die mobile App",
  "p-20":
    "Die mobile App läuft auf Expo SDK 54. Wenn ich heute anfinge, würde ich Expo nicht verwenden.",
  "p-21":
    "Die Begründung ist eigene Erfahrung. Seit der Abschaltung von olllo habe ich mich mit rein nativer iOS-Entwicklung beschäftigt, und den Build selbst in der Hand zu haben, im Simulator und auf einem echten Gerät zu debuggen und Änderungen auszuliefern, ist ohne die Übersetzungsschicht deutlich besser. Das Versprechen von Expo lautet „JavaScript schreiben, auf zwei Plattformen ausliefern“. Das Versprechen ist echt. Der Preis ist es auch: Wenn etwas kaputtgeht, ist das Feld „Ist das ein JS-Bug, ein Bug im Expo SDK, ein Bug im Metro-Bundler, ein Problem mit der iOS-Expo-Konfiguration oder ein echter nativer Bug?“ breit. Nativ ist das Feld schmaler, die Werkzeuge sind schärfer, und der Debugger lügt Sie nicht darüber an, was auf dem Gerät ist.",
  "p-22":
    "Für ein Solo-Produkt, das wirklich vom ersten Tag an iOS und Android bedienen will, lässt sich Expo immer noch vertreten. Für ein Solo-Produkt, bei dem iOS die Hauptoberfläche ist (und das wurde die mobile App von olllo, als die Nutzungsdaten zeigten, wo die Nutzer tatsächlich waren), würde ich Swift schreiben.",
  "the-half-built-analytics-abstraction": "Die halbfertige Analytics-Abstraktion",
  "p-23":
    "<code>packages/analytics</code> trägt einen Namen, der Austauschbarkeit verspricht. Aufrufstellen importieren <code>analytics</code> aus <code>@repo/analytics</code> statt aus <code>posthog-js</code>, und genau das würden Sie wollen, falls Sie je den Anbieter wechseln müssen. Die Grenze liegt beim Importpfad.",
  "p-24":
    "Die Methoden darunter sind nicht abstrahiert. <code>analytics.capture()</code>, <code>analytics.identify()</code>, <code>analytics.flush()</code> sind Methodennamen von PostHog. Das Paket re-exportiert posthog-js direkt, nur unter einem anderen Bezeichner. Die Server-Variante instanziiert <code>new PostHog(...)</code>, und der No-op-Shim für die Entwicklung ahmt die Schnittstelle von PostHog nach.",
  "p-25":
    "Jetzt, da ich von PostHog weggehe (die Oberfläche ist schwerer zu bedienen, als ich erwartet hatte, die Slack-Integration ist flach, die Ansichten, die ich will, baue ich leichter selbst), wird sichtbar, was fehlt. Zwei Wege nach vorn:",
  "list-4": [
    "Die selbst gebaute Analytics-Schicht an die Methoden-API von PostHog anpassen. Der Austausch des Pakets bleibt auf eine Datei beschränkt.",
    "Alle Aufrufstellen auf eine neue API umstellen. Dann ändert sich auch die Form des Pakets.",
  ],
  "p-26":
    "Beides geht. Die Lehre: Eine halbe Abstraktion ist in einer bestimmten Hinsicht schlechter als gar keine. Sie lässt Sie glauben, der Austausch sei billiger, als er ist. Eine Paketgrenze, deren Name Austauschbarkeit verspricht, sieht aus wie eine Schnittstelle; sie ist keine, solange nicht auch die Methoden darunter gekapselt sind.",
  "p-27":
    "Wenn ich es noch einmal täte, würde ich entweder den ganzen Weg gehen (eine generische Schnittstelle für capture/identify, PostHog darin gekapselt) oder gar keinen (Aufrufstellen importieren <code>posthog-js</code> direkt, mit einmaligen Migrationskosten, wenn der Austausch irgendwann kommt). Der Mittelweg ist der teure.",
  "bought-vs-built": "Gekauft oder gebaut",
  "p-28": "Was ich gekauft habe:",
  "list-5": [
    "Clerk (Auth, Sessions, Social Login, Verwaltung von Organisationen, Webhooks)",
    "Stripe (Abos, Abrechnung, Kundenportal)",
    "Resend (Transaktions- + Marketing-Mails)",
    "Knock (Benachrichtigungen über mehrere Kanäle, Nutzereinstellungen)",
    "Vercel (Hosting, Edge Runtime, AI Gateway)",
    "Anthropic über das Gateway (Claude-Modelle)",
    "Sentry (Fehlererfassung)",
    "Logtail (strukturierte Logs)",
    "Upstash Redis (Rate Limiting)",
    "Sanity (CMS für Marketingtexte)",
  ],
  "p-29": "Was ich gebaut habe:",
  "list-6": [
    "Den Reflexionsablauf mit mehreren Agenten (siehe <a3>KI-Produkthandwerk</a3>)",
    "Den Chat zum Verfeinern von Erfolgen",
    "Das System für Warteliste + Einladungen + dauerhaft kostenlose Zugänge (siehe <a4>Growth Engineering</a4>)",
    "Die Einwilligung für Marketing-Mails + Abmeldung per Token (siehe <a5>Growth Engineering</a5>)",
    "Die Pipeline für Sprachaufnahmen (Audio aufgenommen, transkribiert, dann in einen Eintrag im STAR-Format überführt)",
  ],
  "p-30":
    "Die Aufteilung ist grob: alles Austauschbare gekauft, alles gebaut, was das Produkt ausmacht. Der Instinkt war in fast jedem Fall richtig. Auth, Zahlungen und E-Mail-Versand sind austauschbare Ware. Das Reflexionsgespräch ist das Produkt, und es selbst zu bauen war der einzige Weg, auf dem es funktionieren konnte.",
  "p-31":
    "Zwei Entscheidungen für Anbieter sehen im Rückblick anders aus, als ich bei der Auswahl dachte.",
  "p-32":
    "PostHog gegen eine selbst gebaute Analytics-Schicht. Das Produkt war schwerer zu bedienen und zu integrieren, als ich erwartet hatte, vor allem beim Anpassen von Diagrammen und bei Slack-Alarmen. Ich habe angefangen, eine schlanke Analytics-Lösung in der App zu bauen, zugeschnitten auf die Kennzahlen, die olllo wirklich brauchte, und das war überraschend billig. Vielleicht übersehe ich Komplexität, die PostHog ohne Zutun erledigt: Funnel-Werkzeuge, die Mathematik der Retention-Kohorten, Session Replay. Ob die selbst gebaute Version einfach bleibt, wenn ich Anwendungsfälle hinzufüge, ist die offene Frage.",
  "p-33":
    "Knock stellte sich als enger heraus als das, wofür ich es gekauft hatte. Ich wählte Knock, um Benachrichtigungen über mehrere Kanäle zu verteilen, also E-Mail, In-App und Push, mit Nutzereinstellungen und einer API für den Versandverlauf. In der Praxis nutzte ich es nur für die Verwaltung von Zeitplänen. Damit die E-Mails in ganz olllo gleich aussahen, musste ich die Vorlagen in meinem eigenen Paket <code>@repo/email</code> rendern und über Resend verschicken. Der echte Ablauf ist also: Knock löst einen geplanten Webhook aus, <code>apps/api</code> hört zu, das E-Mail-Paket rendert, Resend stellt zu. Das Versprechen von Knock als Versender für mehrere Kanäle überlebte den praktischen Bedarf an einheitlichem E-Mail-Design nicht. Im Rückblick würde ich erwägen, die Abhängigkeit von Knock durch einen Cron und eine eigene Zeitplanung zu ersetzen, denn der Wert, den ich daraus zog, war der Zeitplan, nicht der Versand über mehrere Kanäle.",
  "p-34":
    "Der Rest des gekauften Stacks hat sich klar gelohnt. Clerk, Stripe, Resend, Vercel + AI Gateway, Sentry, Logtail, Upstash und Sanity taten alle, was sie versprachen, und sparten vom ersten Tag an spürbar Bauzeit.",
  "figure-6": {
    alt: "Tabelle: was gekauft wurde, was gebaut wurde und warum.",
    description:
      "Drei Abschnitte. GEKAUFT · AUSTAUSCHBAR (alles, wofür ich kein Handwerker sein musste): Clerk (Auth, Sessions, Organisationen), Stripe (Abos, Abrechnung), Resend (E-Mail-Versand), Vercel (Hosting, Edge, Gateway), Anthropic (Claude über das Gateway), Sentry (Fehlererfassung), Logtail (strukturierte Logs), Upstash (Redis, Rate Limiting), Sanity (Marketing-CMS), alle markiert mit „wie versprochen“. GEKAUFT · WÜRDE ICH ÜBERDENKEN (die zwei, die den Kontakt mit dem Design nicht überlebten): PostHog (Analytics; Bedienung, Erfahrung und Aufwand waren nicht ideal), Knock (Benachrichtigungen über mehrere Kanäle; enger genutzt, nur für Zeitpläne, die ich selbst hätte bauen können). GEBAUT · PRODUKT (die fünf Oberflächen, bei denen Selberbauen der einzige Weg war): Reflexionsablauf mit mehreren Agenten (der Kern des Gesprächs), Chat zum Verfeinern von Erfolgen (die Oberfläche zum Bearbeiten), Warteliste + Einladungen + kostenlose Zugänge (kontrollierter Rollout), Marketing-Einwilligung + Abmeldung per Token (Compliance, erster Tag), Pipeline Sprache → STAR-Extraktion (von der Aufnahme zum Eintrag).",
  },
  "why-solo": "Warum solo",
  "p-35": "Die ehrliche Antwort auf „Warum solo?“ ist nicht „Ich arbeite lieber allein“.",
  "p-36":
    "Ich habe olllo zu zweit angefangen, und nach etwa einem Monat stand die andere Person nicht mehr zur Verfügung. Ich hatte zu diesem Zeitpunkt zwei Möglichkeiten: pausieren und jemand Neues zum Mitbauen finden oder den zweiten Platz mit übernehmen und weitermachen. Die Architekturentscheidungen oben folgen größtenteils daraus, dass ich weitergemacht habe.",
  "p-37":
    "Ein zu zweit gebautes olllo sähe vermutlich anders aus. Ein Teil der strukturellen Disziplin, die ich mir auferlegt habe (die Verfassung, die Prüfungen der Spezifikation, die Hierarchie in vier Schichten), existiert, weil sich ein Team von einem nicht auf Reviews verlassen kann, um Qualität durchzusetzen. Sie muss also festgeschrieben sein. Mit einem zweiten Engineer hätte mehr von dieser Disziplin informell bleiben können. Mit einem dritten oder vierten hätten sich mehr Paketgrenzen aus der Verantwortung ergeben statt aus der Kopplung.",
  "p-38":
    "Dass die Architektur so ist, wie sie ist, liegt auch daran, wer sie gebaut hat. Das sollte man laut sagen, statt so zu tun, als sei die Struktur immer der Plan gewesen.",
  "what-id-take-into-another-product": "Was ich in ein anderes Produkt mitnähme",
  "p-39":
    "Die Trennung in Apps + Pakete, mit Turborepo als Rückgrat und einem pnpm-Workspace. Der universelle Standard für jedes Produkt, das komplexer ist als eine einzelne Next.js-App.",
  "p-40":
    "Ein eigenes Deployment für Webhooks und Cron. Alles, was nach dem Zeitplan anderer läuft (Stripe, Clerk, Resend, Cron), gehört in ein eigenes Deployment mit eigenem Auth-Modell. Am ersten Tag wirkt das nicht notwendig. Im dritten Monat wirkt es selbstverständlich.",
  "p-41":
    "Die Komponentenhierarchie in vier Schichten, festgeschrieben in einer Verfassung. Billig durchzusetzen, teuer nachzurüsten, wächst ohne Änderung mit einem Team mit.",
  "p-42":
    "Das Muster AI Gateway. Egal, welchen Anbieter Sie wählen: Leiten Sie alles durch einen einzigen Durchgang, nehmen Sie die Observability mit, die Sie dabei geschenkt bekommen, und behandeln Sie Modellwechsel als Konfiguration statt als Refactoring.",
  "p-43":
    "Eine einzige Datenbank als Standard. Teilen Sie, wenn Sie einen Grund haben. Teilen Sie nicht, weil sich die Bereiche verschieden anfühlen.",
  "p-44":
    "Was ich nicht mitnehmen würde: Expo, die halb abstrahierte Analytics-Schicht und die Art, wie ich Knock integriert habe, ohne zu prüfen, ob das Versprechen vom Versand über mehrere Kanäle meine eigenen Designvorgaben überlebt.",
  "the-meta-point": "Worum es im Kern geht",
  "p-45":
    "Wer solo + mit KI baut, betreibt Architektur nicht, um wie ein Senior Engineer auszusehen. Es geht darum, Entscheidungen zu treffen, deren Wirkung sich summiert, Grenzen zu ziehen, die das künftige Ich wiedererkennt, und die Abstraktionen wegzulassen, die am ersten Tag schmeicheln und am neunzigsten teuer sind.",
  "p-46":
    "Das meiste, was ich gebaut habe, hatte die richtige Form. Austauschen würde ich die Teile, bei denen ich eine Linie gezogen und sie dann nicht zu Ende durchgesetzt habe. Ein Paket namens <code>@repo/analytics</code>, das die Methoden von PostHog nach außen gibt, ist auf eine kleine, aber folgenreiche Weise unehrlich. Das künftige Ich glaubt dem Paketnamen und entdeckt die Kosten genau in dem Moment, in dem der Austausch billig sein sollte.",
  "p-47":
    "Der Geschmack in Architekturfragen, den ich mitnehmen will, ist da unsentimental. Entweder ist die Grenze die Schnittstelle, oder die Grenze ist nur ein Ordner. Beides ist in Ordnung. Zu vermeiden ist die Grenze, die sich als Schnittstelle ausgibt und keine ist.",
} satisfies typeof En.architectureAndTechnology;
