import type * as En from "../en/work-olllo-architecture-and-technology";

// The Italian text of the architecture study. A machine translation of the English file of the
// same name, labelled as such on the site.
export const architectureAndTechnology = {
  "solo-architecture-nine-apps-twenty-packages":
    "Architettura in solitaria: nove app, venti pacchetti",
  "p-1":
    "Un giro nel monorepo di olllo: cosa è stato costruito, cosa ha retto e cosa riconsidererei con il senno di poi di quattro mesi.",
  "figure-1": {
    alt: "Mappa del monorepo di Olllo: nove app sopra pacchetti condivisi divisi in quattro famiglie.",
    description:
      "Il monorepo di olllo a colpo d’occhio: nove superfici distribuite (app, api, web, mobile, email, workflows, docs, storybook, studio) sopra venti pacchetti condivisi raggruppati in quattro famiglie: fondamenta (typescript-config, next-config, database, design-system), domini di prodotto (ai, chatbot, email, payments, notifications), trasversali (auth, feature-flags, internationalization, rate-limit, security, storage, webhooks, observability) e operativi (analytics, seo, workflow-utils).",
  },
  opening: "Apertura",
  "p-2":
    "L’architettura per una persona è un problema diverso dall’architettura per molte. La risposta di un team di dieci è progettare per i passaggi di consegne, il parallelismo e il carico di chi fa le review. La risposta di un team di uno deve progettare per qualcun altro: il sé futuro, che tra tre mesi erediterà ogni decisione senza ricordarne il perché.",
  "p-3":
    "Il monorepo di olllo è la versione di tutto questo che ho rilasciato. Nove app, venti pacchetti, trentotto funzioni numerate in quattro mesi. Gran parte la ricostruirei allo stesso modo. Una parte no. Questo caso di studio è la versione onesta di entrambe.",
  "the-shape": "La forma",
  "p-4":
    "Il repo è un workspace Turborepo su pnpm. La divisione tra app e pacchetti è la spina dorsale: le app sono superfici distribuite, i pacchetti sono librerie condivise da due o più app.",
  "p-5": "Le app:",
  "list-1": [
    "<code>app</code>: il prodotto autenticato in cui vivono gli utenti, Next.js 16 con App Router, 112 route API",
    "<code>api</code>: la superficie per webhook + cron + amministrazione, distribuita separatamente da <code>app</code> (ne parlo più sotto)",
    "<code>web</code>: il sito di marketing",
    "<code>mobile</code>: il client iOS/Android (Expo SDK 54)",
    "<code>email</code>: l’app di anteprima di React Email",
    "<code>docs</code>, <code>storybook</code>, <code>studio</code>: strumenti interni",
    "<code>workflows</code>: processi in background distribuiti come servizio separato",
  ],
  "p-6": "I pacchetti, raggruppati per ciò che fanno:",
  "list-2": [
    "Fondamenta: <code>typescript-config</code>, <code>next-config</code>, <code>database</code> (Prisma), <code>design-system</code> (basato su shadcn/ui, con le riserve spiegate in <a1>Coerenza tra piattaforme</a1>)",
    "Domini di prodotto: <code>ai</code>, <code>chatbot</code>, <code>email</code>, <code>payments</code>, <code>notifications</code>",
    "Trasversali: <code>auth</code> (Clerk), <code>feature-flags</code>, <code>internationalization</code>, <code>rate-limit</code>, <code>security</code>, <code>storage</code>, <code>webhooks</code> (in uscita, basati su Svix), <code>observability</code> (Sentry + Logtail)",
    "Operativi: <code>analytics</code>, <code>seo</code>, <code>workflow-utils</code>",
  ],
  "p-7":
    "Sono più superfici di quante ne abbia di solito un prodotto costruito da una persona sola. La forma è voluta: ogni app è un deploy separato con responsabilità separate, ogni pacchetto è un confine che sapevo di voler poter sostituire o scalare in modo indipendente.",
  "figure-2": {
    alt: "Griglia che mostra quali pacchetti condivisi usa ciascuna delle nove app.",
    description:
      "Una griglia delle dipendenze: ogni riga è un pacchetto (typescript-config, next-config, design-system, database, auth, feature-flags, internationalization, ai, chatbot, email, payments, notifications, rate-limit, security, storage, webhooks, observability, analytics, seo, workflow-utils), ogni colonna è un’app (app, api, web, mobile, email, workflows, docs, story, studio). Le celle piene mostrano quale app usa quale pacchetto. Le barre in fondo mostrano i pacchetti usati per app: app ne usa 18, api ne usa 14, web ne usa 8, mobile ne usa 9, email ne usa 4, workflows ne usa 7, docs ne usa 3, story ne usa 2, studio ne usa 1.",
  },
  "decisions-that-held-up": "Decisioni che hanno retto",
  "p-8": "Quattro scelte architetturali che difenderei in un colloquio ostile.",
  "splitting-apps-api-from-apps-app": "Separare <code>apps/api</code> da <code>apps/app</code>",
  "p-9":
    "<code>apps/api</code> è un deploy Next.js a sé, con una porta tutta sua (3002 in sviluppo). Serve solo webhook in ingresso (autenticazione Clerk, pagamenti Stripe, email Resend), endpoint cron (keep-alive, email in sequenza) e una sottile API di amministrazione. Le route rivolte agli utenti stanno in <code>apps/app</code>, che ha 112 route API per le funzioni del prodotto.",
  "p-10":
    "Le ragioni sono pratiche. I webhook richiedono la verifica della firma e nessuna sessione Clerk; le route del prodotto richiedono esattamente il contrario. La protezione BotID sta su <code>api</code>, non su <code>app</code>. Un handler Stripe instabile non dovrebbe poter mandare giù l’app rivolta agli utenti. Il carico dei webhook arriva a raffiche e dall’esterno; quello del prodotto è regolare e autenticato. Nessuna di queste ragioni è decisiva da sola; è l’insieme che ha reso la separazione degna di essere mantenuta.",
  "p-11":
    "Il costo è un’app Next.js in più da distribuire e uno sviluppo in locale leggermente più complesso (la CLI di Stripe inoltra alla porta 3002, l’app gira sulla porta 3000). Il vantaggio è che non ho mai dovuto pensare a «questo middleware deve girare sul webhook?» o «e se questo cron toglie risorse al prodotto?».",
  "figure-3": {
    alt: "Due pannelli che confrontano l’app API con l’app principale e spiegano perché sono state separate.",
    description:
      "Due pannelli impilati. In alto: apps/api sulla porta 3002, senza sessione Clerk, con protezione BotID e verifica della firma; le route in ingresso sono webhook (Stripe, Clerk, Resend, Knock, tutti con firma verificata), cron (keep-alive ogni 5m, email in sequenza ogni ora) e una sottile superficie di amministrazione. In basso: apps/app sulla porta 3000, sessione Clerk obbligatoria, superficie autenticata del prodotto; le route in ingresso sono (authenticated)/dashboard, /reflections, /accomplishments, più /api/* (×112), tutte protette da Clerk + RLS. Sotto entrambe, i pacchetti condivisi: @repo/database, @repo/auth, @repo/observability, @repo/email, @repo/payments, @repo/notifications, più Vercel Postgres. Quattro punti in evidenza: (01) Modello di autenticazione: firme dei webhook e sessioni Clerk sono l’esatto opposto. (02) Raggio d’impatto: un handler Stripe instabile non può mandare giù il prodotto. (03) Forma del carico: i webhook arrivano a raffiche + dall’esterno; il prodotto è regolare + autenticato. (04) BotID: sta su api, non su app. Un solo posto in cui applicarlo.",
    caption:
      "Le quattro ragioni per cui vale la pena mantenere la separazione, fianco a fianco. Modello di autenticazione e forma del carico divergono nettamente ai due lati del confine; raggio d’impatto e applicazione di BotID funzionano solo perché il confine esiste.",
  },
  "vercel-ai-gateway-as-a-universal-chokepoint":
    "Vercel AI Gateway come passaggio obbligato universale",
  "p-12":
    "Ogni richiesta all’IA nel sistema passa da Vercel AI Gateway. La configurazione in <code>packages/ai/lib/config/model-tiers.ts</code> dichiara <code>enabled: true</code> e non c’è modo di escluderlo. <a2>Il mestiere dei prodotti di IA</a2> racconta nel dettaglio il design dell’IA; dal punto di vista architetturale, il gateway è la singola decisione più importante dell’intera superficie IA.",
  "p-13":
    "Una sola superficie di osservabilità. Un solo confine per il rate limiting. Un solo livello di monitoraggio dei costi. Un solo posto in cui cambiare i fornitori che stanno sotto. Quando Anthropic rilascia un modello più veloce, la sostituzione è una modifica di configurazione. Quando voglio sapere quanto ha speso ieri il sistema in IA, la risposta è una schermata. Quando aggiungo una nuova funzione di IA, il lavoro di osservabilità è già tutto fatto.",
  "figure-4": {
    alt: "Diagramma di sei chiamanti che passano da un solo gateway di IA per arrivare ai fornitori dei modelli.",
    description:
      "Sei chiamanti passano da un solo gateway: riflessione multi-agente (apps/app, autenticata), rifinitura dei traguardi (apps/app, chat), estrazione Voce → STAR (apps/app, pipeline), chatbot di onboarding (apps/app, @repo/chatbot), riepiloghi in background (apps/workflows), personalizzazione delle email in sequenza (apps/api, cron), tutti verso il Vercel AI Gateway di @repo/ai, che offre osservabilità (un pannello), rate limit (un confine), monitoraggio dei costi (un livello) e cambio di fornitore (modifica di configurazione). Dietro, tre fornitori: Claude Haiku 3.5 (veloce/economico), Claude Sonnet 4.5 (fascia predefinita), Claude Opus 4.5 (ragionamento profondo).",
  },
  "single-postgres-single-prisma-schema": "Un solo Postgres + un solo schema Prisma",
  "p-14":
    "Il livello dei dati è una sola istanza di Vercel Postgres con un solo schema Prisma che copre tutto: dati utente, consenso al marketing, abbonamenti, traguardi, riflessioni, obiettivi, contatti, eventi di notifica. Nessun database separato per il marketing, nessuno per l’autenticazione, nessuno per le analytics.",
  "p-15":
    "La tentazione di dividere c’è sempre stata. Ogni dominio sembra meritare uno schema suo. Il motivo per cui non l’ho fatto è che i dati hanno bisogno di join. Il consenso al marketing è legato allo stato della fatturazione. Il completamento dell’onboarding è legato alla cadenza delle riflessioni. L’idoneità a ricevere notifiche è legata allo stato delle feature flag. Dividere il database avrebbe prodotto lavoro di sincronizzazione senza un vero guadagno di isolamento: la stessa logica di JOIN, solo sparsa tra più servizi e probabilmente implementata come un event bus su misura che nessuno aveva chiesto.",
  "p-16":
    "A un team, prima o poi, questa impostazione starebbe stretta. Un prodotto costruito da una persona sola non è mai arrivato alla dimensione in cui i limiti si vedono.",
  "the-four-layer-component-hierarchy": "La gerarchia dei componenti a quattro livelli",
  "p-17": "I componenti vivono in uno di quattro posti, codificati nella costituzione:",
  "list-3": [
    "<code>packages/design-system/components/</code>: primitive di UI, nessuna logica di business (base shadcn/ui + wrapper per i form)",
    "<code>apps/app/components/{domain}/</code>: usati da due o più funzioni",
    "<code>apps/app/app/(authenticated)/_components/</code>: shell di layout (barra laterale, intestazione, navigazione)",
    "<code>apps/app/app/(authenticated)/{feature}/_components/</code>: componenti della route di una funzione",
  ],
  "p-18":
    "L’albero decisionale sta in una pagina della costituzione. Componente nuovo, una sola domanda: dove vive? La risposta è determinata, non negoziata. C’è un percorso di promozione per quando un componente passa dalla singola route alla condivisione nell’app e poi al design system.",
  "p-19":
    "Il motivo per cui ha retto: da soli, la tentazione è considerare ogni componente degno di essere promosso nel design system perché lo si è visto due volte. La gerarchia costringe ad aspettare il terzo uso, cioè il momento in cui l’astrazione è davvero sicura. La maggior parte dei componenti resta nelle cartelle <code>_components</code>, che è esattamente dove dovrebbe stare.",
  "figure-5": {
    alt: "Diagramma dei quattro livelli di componenti, dalle primitive del design system ai componenti delle funzioni.",
    description:
      "Quattro livelli impilati della gerarchia dei componenti: Livello 04 componenti di route (composizioni usate una volta sola, limitate a una route, in apps/app/app/(features)/.../components/), Livello 03 componenti della shell di layout (cornice della pagina, navigazione, impalcatura delle route, in apps/app/components/layout/), Livello 02 componenti condivisi nell’app (primitive composte riutilizzate tra le funzioni, in apps/app/components/shared/) e Livello 01 primitive del design system (shadcn/ui, 50+ componenti di proprietà nel repo, in packages/design-system/components/ui/).",
    caption:
      "Quattro livelli, un solo albero decisionale. Componente nuovo? Una sola domanda: dove vive? La risposta è determinata, non negoziata.",
  },
  "decisions-id-reconsider": "Decisioni che riconsidererei",
  "expo-for-mobile": "Expo per il mobile",
  "p-20": "L’app mobile è su Expo SDK 54. Se iniziassi oggi non userei Expo.",
  "p-21":
    "Il ragionamento viene dall’esperienza diretta. Da quando ho chiuso olllo ho passato del tempo nello sviluppo iOS nativo puro, e controllare la build, fare debug tra il simulatore e un dispositivo fisico e rilasciare modifiche è un’esperienza decisamente migliore senza il livello di traduzione. La promessa di Expo è «scrivi JavaScript, rilascia su due piattaforme». La promessa è reale. Anche il costo è reale: quando qualcosa si rompe, il campo di «è un bug JS, un bug dell’SDK di Expo, un bug del bundler Metro, un problema di configurazione tra iOS ed Expo o un vero bug nativo» è ampio. Con il nativo il campo è più stretto, gli strumenti sono più affilati e il debugger non racconta bugie su cosa c’è sul dispositivo.",
  "p-22":
    "Per un prodotto costruito da soli che punta davvero sia a iOS sia ad Android dal primo giorno, Expo resta difendibile. Per un prodotto costruito da soli in cui iOS è la superficie principale (ed è quello che l’app mobile di olllo ha finito per essere, quando i dati d’uso hanno mostrato dove fossero davvero gli utenti), scriverei in Swift.",
  "the-half-built-analytics-abstraction": "L’astrazione delle analytics costruita a metà",
  "p-23":
    "<code>packages/analytics</code> porta un nome che promette sostituibilità. I punti di chiamata importano <code>analytics</code> da <code>@repo/analytics</code> e non da <code>posthog-js</code>, che è esattamente ciò che si vorrebbe se mai servisse cambiare fornitore. Il confine sta nel percorso di import.",
  "p-24":
    "I metodi che stanno sotto non sono astratti. <code>analytics.capture()</code>, <code>analytics.identify()</code>, <code>analytics.flush()</code> sono nomi di metodi di PostHog. Il pacchetto riesporta direttamente posthog-js con un identificatore rinominato. La variante lato server istanzia <code>new PostHog(...)</code> e lo shim no-op per lo sviluppo imita l’interfaccia di PostHog.",
  "p-25":
    "Ora che sto lasciando PostHog (l’interfaccia è più difficile da usare di quanto mi aspettassi, l’integrazione con Slack è superficiale, le viste che voglio sono più facili da costruire da me), l’incompletezza si vede. Due strade possibili:",
  "list-4": [
    "Costruire il livello di analytics fatto in casa con gli stessi metodi dell’API di PostHog. La sostituzione del pacchetto resta in un solo file.",
    "Aggiornare tutti i punti di chiamata a una nuova API. Cambia anche la forma del pacchetto.",
  ],
  "p-26":
    "Vanno bene entrambe. La lezione è che una mezza astrazione è peggio di nessuna astrazione in un modo preciso: fa credere che la sostituzione costi meno di quanto costa. Un confine di pacchetto con un nome che promette sostituibilità sembra un’interfaccia; non lo è, finché non vengono incapsulati anche i metodi che stanno sotto.",
  "p-27":
    "Se lo rifacessi, andrei fino in fondo (un’interfaccia generica capture/identify, con PostHog incapsulato dentro) oppure non lo farei affatto (i punti di chiamata importano direttamente <code>posthog-js</code>, con un costo di migrazione da pagare una volta sola quando la sostituzione arriverà). La via di mezzo è quella costosa.",
  "bought-vs-built": "Comprato o costruito",
  "p-28": "Cosa ho comprato:",
  "list-5": [
    "Clerk (autenticazione, sessioni, login social, gestione delle organizzazioni, webhook)",
    "Stripe (abbonamenti, fatturazione, portale clienti)",
    "Resend (email transazionali + di marketing)",
    "Knock (instradamento delle notifiche multicanale, preferenze utente)",
    "Vercel (hosting, runtime edge, AI Gateway)",
    "Anthropic tramite il gateway (modelli Claude)",
    "Sentry (tracciamento degli errori)",
    "Logtail (log strutturati)",
    "Upstash Redis (per il rate limiting)",
    "Sanity (CMS per i testi di marketing)",
  ],
  "p-29": "Cosa ho costruito:",
  "list-6": [
    "Il flusso di riflessione multi-agente (vedi <a3>Il mestiere dei prodotti di IA</a3>)",
    "La chat per rifinire i traguardi",
    "Il sistema lista d’attesa + inviti + accessi gratuiti per sempre (vedi <a4>Growth engineering</a4>)",
    "Il consenso alle email di marketing + la disiscrizione tramite token (vedi <a5>Growth engineering</a5>)",
    "La pipeline di registrazione vocale (audio registrato, trascritto, poi estratto in un’annotazione in formato STAR)",
  ],
  "p-30":
    "La divisione, a grandi linee: ho comprato ogni commodity, ho costruito ogni superficie di prodotto. L’istinto era giusto in quasi tutti i casi. Autenticazione, pagamenti e consegna delle email sono tutte commodity. La conversazione di riflessione è il prodotto, e costruirla su misura era l’unico modo perché potesse funzionare.",
  "p-31":
    "Due decisioni sui fornitori, con il senno di poi, appaiono diverse da come pensavo quando li ho scelti.",
  "p-32":
    "PostHog, da sostituire con un livello di analytics fatto in casa. Il prodotto era più difficile da usare e da integrare di quanto mi aspettassi, soprattutto per la personalizzazione dei grafici e gli avvisi su Slack. Ho iniziato a costruire dentro l’app delle analytics leggere, tagliate sulle metriche di cui olllo aveva davvero bisogno, ed è costato sorprendentemente poco. Può darsi che mi sfugga della complessità che PostHog gestisce gratis: strumenti per i funnel, calcolo della retention per coorte, session replay. Se la versione fatta in casa resterà semplice man mano che aggiungo casi d’uso è la domanda aperta.",
  "p-33":
    "Knock si è rivelato più ristretto di ciò per cui l’avevo comprato. L’avevo scelto per instradare le notifiche su più canali, tra email, in-app e push, con preferenze utente e un’API per lo storico degli invii. In pratica l’ho usato solo per gestire la pianificazione degli invii. Mantenere coerente lo stile delle email in tutto olllo significava generare i template dentro il mio pacchetto <code>@repo/email</code> e inviarli con Resend, quindi il flusso reale è: Knock lancia un webhook pianificato, <code>apps/api</code> ascolta, il pacchetto email genera, Resend consegna. La promessa di Knock come mittente multicanale non è sopravvissuta alla necessità pratica di un design coerente delle email. Con il senno di poi, valuterei di sostituire la dipendenza da Knock con un cron e una pianificazione mia, dato che il valore che ne ho ricavato era la pianificazione, non l’invio multicanale.",
  "p-34":
    "Il resto di ciò che ho comprato ha ripagato senza riserve. Clerk, Stripe, Resend, Vercel + AI Gateway, Sentry, Logtail, Upstash e Sanity si sono comportati tutti come promesso e hanno fatto risparmiare parecchio tempo di sviluppo fin dal primo giorno.",
  "figure-6": {
    alt: "Tabella di cosa è stato comprato, cosa è stato costruito e perché.",
    description:
      "Tre sezioni. COMPRATO · COMMODITY (tutti i pezzi su cui non mi serviva essere un artigiano): Clerk (autenticazione, sessioni, organizzazioni), Stripe (abbonamenti, fatturazione), Resend (consegna delle email), Vercel (hosting, edge, gateway), Anthropic (Claude tramite gateway), Sentry (tracciamento degli errori), Logtail (log strutturati), Upstash (Redis, rate limit), Sanity (CMS di marketing), tutti segnati «come promesso.» COMPRATO · DA RICONSIDERARE (i due che non sono sopravvissuti al contatto con il design): PostHog (analytics: usabilità, esperienza e impegno richiesto non erano ideali), Knock (notifiche multicanale: usato in un ambito più ristretto, solo pianificazione, che avrei potuto costruire io). COSTRUITO · PRODOTTO (le cinque superfici per cui costruire su misura era l’unico modo): flusso di riflessione multi-agente (il cuore conversazionale), chat per rifinire i traguardi (la superficie di modifica), sistema lista d’attesa + inviti + accessi gratuiti (rilascio controllato), consenso al marketing + disiscrizione tramite token (conformità, dal primo giorno), pipeline di estrazione Voce → STAR (dalla registrazione audio all’annotazione finita).",
  },
  "why-solo": "Perché da solo",
  "p-35": "La risposta onesta a «perché da solo» non è «preferisco lavorare da solo».",
  "p-36":
    "Ho iniziato olllo insieme a un’altra persona, che dopo circa un mese non è stata più disponibile. A quel punto avevo due opzioni: fermarmi e trovare qualcun altro con cui costruire, oppure coprire anche il secondo posto e andare avanti. Le decisioni architetturali documentate qui sopra discendono in gran parte dalla scelta di andare avanti.",
  "p-37":
    "Una versione di olllo costruita in due avrebbe probabilmente un aspetto diverso. Parte della disciplina strutturale che mi sono imposto (la costituzione, i controlli sulle specifiche, la gerarchia a quattro livelli) esiste perché un team di uno non può contare sulle review per far rispettare il gusto, quindi il gusto va codificato. Con un secondo ingegnere, una parte maggiore della disciplina avrebbe potuto restare informale. Con un terzo o un quarto, più confini tra i pacchetti sarebbero stati dettati dalla responsabilità e non dall’accoppiamento.",
  "p-38":
    "L’architettura è quella che è anche per via di chi l’ha costruita. Vale la pena dirlo ad alta voce, invece di fingere che la struttura fosse il piano fin dall’inizio.",
  "what-id-take-into-another-product": "Cosa porterei in un altro prodotto",
  "p-39":
    "La divisione app + pacchetti, con Turborepo come ossatura e un workspace pnpm. È l’impostazione di base universale per qualsiasi prodotto più complesso di una singola app Next.js.",
  "p-40":
    "L’isolamento del deploy per webhook e cron. Tutto ciò che gira secondo i tempi di qualcun altro (Stripe, Clerk, Resend, cron) deve stare in un deploy a sé, con il proprio modello di autenticazione. Il primo giorno non sembrerà necessario. Al terzo mese sembrerà ovvio.",
  "p-41":
    "La gerarchia dei componenti a quattro livelli, codificata in una costituzione. Costa poco farla rispettare, costa molto introdurla dopo, si estende a un team senza modifiche.",
  "p-42":
    "Il pattern dell’AI Gateway. Qualunque fornitore si scelga, far passare tutto da un unico punto obbligato, avere l’osservabilità gratis, trattare i cambi di modello come configurazione e non come refactoring.",
  "p-43":
    "Un solo database come impostazione di base. Dividere quando c’è un motivo. Non dividere perché i domini sembrano diversi.",
  "p-44":
    "Cosa non mi porterei dietro: Expo, il livello di analytics astratto a metà e il modo in cui ho integrato Knock senza verificare che la promessa dell’invio multicanale sopravvivesse ai miei stessi vincoli di design.",
  "the-meta-point": "Il punto di fondo",
  "p-45":
    "Lo scopo dell’architettura, quando si costruisce da soli e con l’IA, non è sembrare un ingegnere senior. È prendere decisioni che fruttano nel tempo, tracciare confini che il sé futuro riconoscerà ed evitare le astrazioni che lusingano il primo giorno e costano care il novantesimo.",
  "p-46":
    "Gran parte di ciò che ho costruito aveva la forma giusta. I pezzi che sostituirei sono quelli in cui ho tracciato una linea e poi non ho finito di farla rispettare. Un pacchetto chiamato <code>@repo/analytics</code> che espone i metodi di PostHog è disonesto in un modo piccolo ma non senza conseguenze. Il sé futuro crederà al nome del pacchetto e scoprirà il costo nel momento esatto in cui la sostituzione avrebbe dovuto essere economica.",
  "p-47":
    "Il gusto architetturale che voglio portare avanti non fa sentimentalismi su questo. O il confine è l’interfaccia, o il confine è solo una cartella. Vanno bene entrambi. Da evitare è il confine che finge di essere un’interfaccia e non lo è.",
} satisfies typeof En.architectureAndTechnology;
