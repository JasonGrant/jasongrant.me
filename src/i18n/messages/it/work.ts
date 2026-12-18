import type * as En from "../en/work";

// The Italian text of the Work section: index, studio page, olllo and Wren pages, and one title
// and result per entry. A machine translation of ../en/work.ts, labelled as such on the site.

export const workSection = {
  entries: {
    "hi-marley": {
      title: "Hi Marley",
      result:
        "Ricostruire per fasi una piattaforma per la gestione dei sinistri: esplorare in Figma, decidere in un prototipo in codice, completare nel codice di produzione i pattern collaudati.",
    },
    klaviyo: {
      title: "Klaviyo",
      result:
        "Quattro anni alla guida del design mentre l’organizzazione passava da 12 a 80 persone: i sistemi, le revisioni e le pratiche per le persone che hanno tenuto alta la qualità, e gli esperimenti e le lingue che hanno fatto crescere il business.",
    },
    hypoth: {
      title: "Hypoth",
      result:
        "Il mio studio per prodotti di IA. Ne ho portati due in beta, li ho chiusi entrambi e ho pubblicato ciò che il primo mi ha insegnato.",
    },
    olllo: {
      title: "olllo",
      result:
        "Una riflessione settimanale sulla carriera. Trenta persone si sono iscritte alla lista d’attesa, tre lo usavano ancora dopo un mese e nessuno ha pagato.",
    },
    wren: {
      title: "Wren",
      result:
        "Articoli salvati, trasformati in un episodio narrato, ogni settimana o su richiesta.",
    },
    wayshell: {
      title: "Wayshell",
      result:
        "Un’app Mac nativa che rendeva Claude Code leggibile per product manager e designer. L’ho costruita fino a un prototipo funzionante e non l’ho rilasciata.",
    },
    "olllo/the-honest-post-mortem": {
      title: "Il post-mortem onesto",
      result:
        "Ho rilasciato un prodotto che le persone riconoscevano come risposta a un problema reale. Anche tolta la barriera del prezzo, quasi nessuno si è presentato a usarlo. Ecco cosa mi era sfuggito sulla differenza tra volere una cosa e farla.",
    },
    "olllo/culture-as-code": {
      title: "La cultura come codice · Speckit + applicazione delle regole",
      result:
        "Ho costruito i guardrail che servirebbero a un team di 10, per un team di 1, perché è quando si rilascia da soli che la disciplina frutta più in fretta.",
    },
    "olllo/ai-product-craft": {
      title: "Il mestiere dei prodotti di IA",
      result:
        "Le funzioni di IA sono piacevoli da usare solo quando modello, latenza, affidabilità e UX sono progettati insieme, non sovrapposti a strati.",
    },
    "olllo/architecture-and-technology": {
      title: "Architettura e tecnologia",
      result:
        "Un Turborepo costruito in solitaria, con 38 funzioni rilasciate tra web, mobile nativo e PWA, si regge su una manciata di decisioni portanti.",
    },
    "olllo/growth-engineering-experiments": {
      title: "Esperimenti di growth engineering",
      result:
        "Ho costruito lo stack di crescita (lista d’attesa, questionari, sequenze di email, accessi gratuiti per sempre) e nemmeno la coorte gratuita si è presentata. Ecco la storia degli strumenti di misura.",
    },
    "olllo/design-system-across-web-and-native": {
      title: "Un design system per web e nativo",
      result:
        "Mantenere visivamente coerenti una PWA, una web app Next.js e un’app nativa Expo senza un team di design è un problema di sistema, non di componenti.",
    },
    internationalization: {
      title: "Internazionalizzazione a Klaviyo",
      result:
        "Klaviyo è passata dal solo inglese a sette lingue entro ottobre 2024. Il francese è uscito per primo, nel Q2 2024. In quel trimestre la Francia è stata il paese in più rapida crescita per nuovo business, con un aumento di oltre il 65% sul trimestre precedente, e il CFO ha collegato la tendenza al lancio in francese.",
      why: "Klaviyo si è quotata in borsa a settembre 2023 con un prodotto solo in inglese, quando circa il 31% dei ricavi era internazionale.",
      part: "Ho guidato la strategia di design come uno dei tre responsabili dell’iniziativa. Ho condotto l’audit, scritto le regole linguistiche nel design system, progettato le impostazioni di lingua e supervisionato il design del flusso di traduzione delle email. Ho anche specificato la formattazione dei numeri realizzata dagli ingegneri.",
    },
    "ascent-design-system": {
      title: "Il design system Ascent",
      result:
        "Entro luglio 2023, a due anni dall’inizio, Ascent aveva sostituito l’81% di circa 2.700 componenti di form legacy a Klaviyo. Ha mancato l’obiettivo più grande: il 90% di tutto il lavoro costruito con il sistema entro la fine del 2022.",
      why: "Anni di crescita avevano lasciato debito tecnico, di usabilità e di coerenza. Si capiva chi aveva progettato ogni parte dell’app.",
      part: "Ne sono stato product manager, designer e architetto fondatore. Ho assunto da zero i due team che ci lavoravano e ho costruito io stesso il sito di documentazione.",
    },
    "design-quality-at-scale": {
      title: "Qualità del design su larga scala",
      result:
        "Nella seconda metà del 2024 ho preso la decisione finale su più di 160 revisioni di design a Klaviyo. Prodotto, design e ingegneria mi hanno detto di sentirsi più supportati. Nessuno ha misurato se il prodotto fosse migliorato.",
      why: "L’organizzazione di design è cresciuta da 12 a 80 persone. I design avevano iniziato a rispecchiare l’organigramma, e questo aveva lasciato nell’app pattern incoerenti.",
      part: "Ero responsabile della qualità del design e ho ricostruito tre volte il processo di revisione. Una persona del team, lead designer, faceva le revisioni con me, e la decisione finale era mia.",
    },
    "free-to-paid-experiments": {
      title: "Esperimenti da gratuito a pagamento",
      result:
        "Un esperimento ha aumentato del 14% la conversione a 7 giorni da gratuito a pagamento dei nuovi account, dal 3,95% al 4,50%. L’altro l’ho chiuso dopo circa due settimane, perché stava abbassando l’attivazione.",
      why: "Nel 2024 aumentare la conversione da gratuito a pagamento era una delle massime priorità del team Performance Marketing di Klaviyo, e gli esperimenti precedenti non l’avevano smossa.",
      part: "Ero il product manager e il designer. Ho scritto i PRD, progettato ogni esperimento e portato avanti il lavoro con una persona in stage di ingegneria, nel nuovo team Web Experience, di cui avevo contribuito a sostenere la necessità.",
    },
    "people-systems": {
      title: "Sistemi per le persone in un’organizzazione di design in crescita",
      result:
        "Il coinvolgimento nella mia organizzazione a Klaviyo è passato dall’83% di settembre 2023 al 92% dell’autunno 2024, 22 punti sopra la media aziendale. A ogni domanda hanno risposto cinque o sei persone, quindi lo leggo come un segnale e niente di più.",
      why: "Il sondaggio di settembre 2023 aveva segnalato un problema di equità nelle valutazioni delle prestazioni, e la scala delle carriere aveva zone grigie in cui designer e manager continuavano a imbattersi.",
      part: "Ho scritto la scala delle carriere, le schede di progressione che l’accompagnavano e le indicazioni per le promozioni che il team di leadership del design usava per calibrare.",
    },
    "fidelity-by-intent": {
      title: "Fedeltà secondo l’intento",
      result:
        "Le nuove impostazioni, costruite sulla struttura di un prototipo in codice, sono arrivate a tutti i clienti di Hi Marley a novembre 2025. Un anno dopo, altri ingegneri avevano costruito due terzi delle pagine delle impostazioni sullo stesso framework. Il modo di lavorare che c’è dietro non ha ancora un risultato misurato.",
      why: "Con le consegne statiche in Figma gli ingegneri traducevano immagini e gli stakeholder reagivano a schermate. Niente poteva mostrare un flusso reale, con dati e stati.",
      part: "Ho definito il modello, costruito il prototipo e scritto io stesso una parte significativa del front-end delle impostazioni.",
    },
    "call-voicemail-cards": {
      title: "Dalla dispersione a un’unica scheda vocale condivisa",
      result:
        "La scheda per le chiamate che ho progettato e costruito è stata rilasciata a Hi Marley a novembre 2026, e un secondo team ha iniziato a usare il componente. Il primo assicuratore dovrebbe attivarla a dicembre. Nessuno ne ha ancora misurato l’effetto.",
      why: "I periti avevano bisogno di aprire una chiamata in una pratica e vederne il riepilogo, la trascrizione e la registrazione. La conversazione mostrava già i contenuti vocali in quattro modi diversi.",
      part: "Ho progettato la famiglia di schede e costruito io stesso il componente. La funzione di chiamata, i suoi dati e l’integrazione telefonica sono di altri team.",
    },
    "app-shell": {
      title: "App Shell Evolution a Hi Marley",
      result:
        "Una shell applicativa ridisegnata, con spazio per ciò che la piattaforma farà in seguito.",
    },
  },

  groups: {
    "hi-marley": "Hi Marley",
    klaviyo: "Klaviyo",
    vertex: "Vertex",
    hypoth: "Studio",
  },

  labels: {
    breadcrumb: "Percorso di navigazione",
    figureDescription: "Descrizione della figura",
    viewFullSize: "Vedi a dimensione intera",
    transcript: "Trascrizione",
    firstPublished: "Prima pubblicazione: {place}, {date}.",
    table: "Tabella: {caption}",
    code: "Esempio di codice",
    recreated: "Ricreata per questo studio.",
    startHere: "Inizia da qui",
    period: "{from} – {to}",
    screensNote: "Le immagini in questa pagina contengono testo in inglese.",
    allStudies: "Tutti i {count} casi di studio di {company}",
    moreFrom: "Altri casi di {company}",
  },

  studio: {
    headline: "Uno studio per le domande a cui non riuscivo a smettere di pensare.",
    intro: [
      "Hypoth è stato il mio studio per prodotti di IA, da giugno 2025 a dicembre 2026. Ogni prodotto metteva alla prova una domanda scritta. Ne ho progettati e sviluppati due fino alla beta, li ho chiusi entrambi e ho pubblicato ciò che il primo mi ha insegnato.",
      "I prodotti di IA interessanti non verranno da chi tira a indovinare in che cosa l’IA è brava. Verranno da chi fa domande precise ed è disposto a sbagliare in pubblico.",
    ],
    experimentsHeading: "Esperimenti",
    experiments: {
      olllo: {
        code: "H-01",
        name: "olllo",
        question:
          "Una riflessione settimanale può fare per una carriera più di una valutazione annuale?",
        status: "Chiuso",
        note: "",
      },
      wren: {
        code: "H-02",
        name: "Wren",
        question:
          "La lista «da leggere dopo» che non si smaltisce mai può diventare il podcast che si finisce davvero?",
        status: "Chiuso",
        note: "L’ho chiuso perché i conti non tornavano. Nessuno aveva pagato, ogni utente gratuito costava denaro ogni mese e non credevo che le persone avrebbero pagato un prezzo in grado di coprirlo.",
      },
      wayshell: {
        code: "H-03",
        name: "Wayshell",
        question: "L’app del Mac che fa più paura può diventare la più utile?",
        status: "Prototipo, non rilasciato",
        note: "Mentre lo costruivo, Claude Code stava diventando proprio ciò che Wayshell voleva essere: l’unica superficie per modifiche, consumi e terminale. L’idea non aveva più niente di distintivo, così mi sono fermato.",
      },
    },
    principlesHeading: "Principi",
    principles: [
      {
        title: "Scrivevo prima la domanda.",
        body: "Ogni esperimento è iniziato da una frase scritta, abbastanza netta da poter essere messa alla prova contro una soglia definita. Se non riuscivo a scriverla, non lo costruivo.",
      },
      {
        title: "Rilasciavo in piccolo.",
        body: "Una sola ipotesi per prodotto. Opinioni forti su a chi fosse destinato e su che aspetto avesse il successo. Niente piattaforme, niente suite.",
      },
      {
        title: "Pubblicavo il risultato.",
        body: "Che l’ipotesi reggesse o no, mettevo per iscritto che cosa era successo. Il post-mortem onesto faceva parte del lavoro, non era una nota a piè di pagina.",
      },
    ],
    modelHeading: "Come funzionava",
    model: [
      {
        title: "Prima l’ipotesi, poi il codice.",
        body: "La frase stava in cima al repository, sopra qualsiasi codice.",
      },
      {
        title: "In piccolo, con la disciplina di dieci persone.",
        body: "Controlli sulle specifiche. Controlli sulla documentazione. Controlli sui test. Un file di costituzione applicato a ogni modifica.",
      },
      {
        title: "Un esperimento a tempo, con una soglia fissata in anticipo.",
        body: "Ogni esperimento aveva una finestra di tempo e una soglia di successo definite prima di scrivere qualsiasi codice. Alla fine della finestra la domanda riceveva una risposta: continuare o chiudere.",
      },
      {
        title: "Post-mortem pubblici, non storie di pivot.",
        body: "Se l’ipotesi non reggeva, la pagina lo diceva, nel dettaglio, con i numeri.",
      },
    ],
  },

  olllo: {
    headline:
      "Una riflessione settimanale può fare per una carriera più di una valutazione annuale?",
    intro: [
      "Non come prodotto a cui le persone tornassero. Trenta persone si sono iscritte alla lista d’attesa. Delle venti a cui è stata chiesta una carta, due hanno creato un account e nessuna ha completato la configurazione. Delle dieci invitate senza pagamento, nove hanno creato un account, cinque hanno completato la configurazione e tre lo usavano ancora un mese dopo. Nessuno ha pagato.",
      "Ho deciso di fermarmi a marzo 2026, ho chiuso olllo agli utenti a maggio e ho pubblicato sei casi di studio su ciò che costruirlo mi ha insegnato.",
    ],
    didHeading: "Che cosa faceva olllo",
    did: [
      {
        title: "Registrava il lavoro finché era fresco.",
        body: "Le persone annotavano successi, cose imparate e appunti grezzi nel momento stesso in cui accadevano. Non c’era nessuna serie giornaliera da non spezzare.",
      },
      {
        title: "Chiedeva cinque minuti il venerdì.",
        body: "Tre brevi domande e la settimana era registrata. Il rituale era abbastanza breve da poterlo mantenere.",
      },
      {
        title: "Restituiva il percorso nel lungo periodo.",
        body: "Le viste trimestrali e annuali si componevano da sole a partire da ciò che le persone scrivevano.",
      },
      {
        title: "Restava privato per impostazione predefinita.",
        body: "Nulla usciva da olllo, a meno che la persona non scegliesse di inviarlo.",
      },
    ],
    videoHeading: "olllo in uso",
    videoTitle: "Una panoramica di olllo",
    studiesHeading: "Sei casi di studio",
    studiesIntro:
      "Sei sguardi sulla stessa costruzione. Ognuno si legge da solo. Poco tempo? Meglio cominciare da «Il post-mortem onesto».",
    screensHeading: "Dentro l’app",
    screens: {
      "weekly-reflection":
        "Una riflessione settimanale completata in olllo, con i successi legati a un obiettivo, altri successi e le difficoltà.",
      "star-accomplishment":
        "olllo trasforma una breve chat su un bug del login risolto in una storia con situazione, compito, azione e risultato.",
      "career-goals":
        "olllo scrive la bozza di un obiettivo di carriera a sei mesi, con segnali di progresso e criteri di successo.",
    },
    slidesHeading: "La campagna",
    slidesIntro:
      "Una selezione delle slide che ho pubblicato su LinkedIn mentre la lista d’attesa era aperta, non nell’ordine originale.",
    slides: {
      mission:
        "La nostra missione: aiutare ogni professionista a crescere con chiarezza, fiducia e sostegno.",
      "big-growth": "La grande crescita nasce dai piccoli momenti.",
      "42-percent":
        "Il 42% in più di obiettivi raggiunti: è quanto riferisce chi li mette per iscritto.",
      "your-work":
        "Il tuo lavoro. La tua storia. I tuoi dati. olllo è pensato per i dipendenti, non per i loro manager.",
      "quarter-ends": "Ti blocchi quando arriva la valutazione? olllo è per te.",
      "pop-quiz": "La valutazione non dovrebbe sembrare un’interrogazione a sorpresa.",
      "tip-reflect-weekly":
        "Consiglio: rifletti ogni settimana, non ogni anno. Prenditi cinque minuti ogni venerdì per riflettere.",
      "good-manager":
        "Un buon manager ti aiuta a seguire i tuoi progressi. Un ottimo sistema fa lo stesso.",
      "employee-first-1": "I tuoi dati. La tua storia.",
      "employee-first-2":
        "olllo mette al primo posto i dipendenti, così la tua crescita ti accompagna per tutta la carriera.",
      "founder-1": "Perché sto costruendo olllo, con una foto di Jason Grant.",
      "founder-2":
        "Vedevo di continuo i successi dei colleghi disperdersi tra mille strumenti, le settimane confondersi tra loro e il periodo delle valutazioni trasformarsi in una corsa affannosa.",
      "founder-3":
        "Volevo creare qualcosa che somigliasse a un manager che ti sostiene, dentro un’abitudine settimanale.",
      "olllo-map-1": "olllo è una mappa semplice.",
      "olllo-map-2": "Origine: da dove hai iniziato.",
      "olllo-map-3": "Ascolto, apprendimento, slancio: come cresci, settimana dopo settimana.",
      "olllo-map-4": "Risultato: dove stai andando.",
      "olllo-map-5":
        "Perché il progresso non è un unico grande momento: sono le settimane nel mezzo.",
      "visible-goals-1": "Rendi visibili i tuoi obiettivi.",
      "visible-goals-2":
        "Con olllo puoi registrare l’obiettivo in pochi secondi, annotare i progressi man mano che arrivano e fare il punto ogni settimana.",
      "visible-goals-3":
        "Perché gli obiettivi non falliscono per mancanza di ambizione. Falliscono quando sono invisibili.",
      fades: "olllo ti aiuta a fissare il tuo impatto, prima che svanisca.",
    },
  },

  wayshell: {
    headline: "L’app del Mac che fa più paura può diventare la più utile?",
    intro: [
      "Non l’ho mai scoperto. Ho costruito Wayshell fino a un prototipo funzionante a giugno 2026, e il suo piano di validazione non è mai stato eseguito.",
      "Era un’app Mac nativa che rendeva Claude Code leggibile per product manager e designer: un vero terminale sotto e, sopra, un prodotto che si poteva leggere. Eseguiva Claude Code stesso, con il proprio account Claude.",
      "Mentre lo costruivo, Claude Code stava diventando proprio ciò che Wayshell voleva essere: l’unica superficie per modifiche, consumi e terminale. L’idea non aveva più niente di distintivo, così mi sono fermato.",
    ],
    didHeading: "Che cosa faceva",
    did: [
      {
        title: "Pronta in pochi minuti.",
        body: "Un’app Mac firmata da scaricare. Collegavi il tuo account Claude e arrivavi a un primo risultato utile in un progetto di esempio, senza nient’altro da installare.",
      },
      {
        title: "Sempre orientati, sempre al sicuro.",
        body: "Mostrava sempre in quale cartella e branch ti trovavi, fermava un comando distruttivo prima che partisse, offriva una via d’uscita che funzionava sempre e teneva al sicuro il tuo lavoro quando qualcosa andava storto.",
      },
      {
        title: "Si spiegava da sola.",
        body: "Un pannello di aiuto descriveva i comandi con parole semplici. Gli errori dicevano che cosa era andato storto e che cosa fare dopo. Potevi scrivere a Claude come a una persona e tornare alle conversazioni precedenti.",
      },
      {
        title: "Mostrava che cosa stava facendo Claude.",
        body: "Su che cosa stava lavorando in quel momento, un modo sicuro per fermarlo, un prima e dopo di ogni file modificato, se un’azione in sospeso era sicura e quanto ti restava dei consumi.",
      },
    ],
    screensHeading: "L’app",
    screens: {
      workspace:
        "Wayshell aperto sul proprio repository: l’albero dei file, un prima e dopo di CLAUDE.md dall’inizio della conversazione e il pannello di aiuto che descrive comandi come ls e cd con parole semplici.",
    },
  },

  wren: {
    headline:
      "La lista «da leggere dopo» che non si smaltisce mai può diventare il podcast che si finisce davvero?",
    intro: [
      "Per chi l’ha provato, sì. Wren è stato in beta privata da aprile 2026, con 22 tester e almeno 98 episodi, e l’ho chiuso a dicembre dello stesso anno.",
      "Trasformava gli articoli salvati da una persona in un episodio narrato, ogni settimana o su richiesta. I tester dicevano che dava la sensazione di aver smaltito l’arretrato.",
      "L’ho chiuso perché i conti non tornavano. Nessuno aveva pagato, ogni utente gratuito costava denaro ogni mese e non credevo che le persone avrebbero pagato un prezzo in grado di coprirlo.",
    ],
    didHeading: "Come funzionava",
    did: [
      {
        title: "Salvare.",
        body: "Le persone salvavano tutto ciò che valeva la pena leggere, dai saggi alle newsletter, dal menu di condivisione dell’iPhone, via email o con un’estensione di Chrome.",
      },
      {
        title: "Aspettare.",
        body: "Wren trasformava la lista in un copione costruito intorno a ciò che avevano salvato, poi lo narrava.",
      },
      {
        title: "Ascoltare.",
        body: "L’episodio era pronto per una passeggiata o per il tragitto casa-lavoro.",
      },
    ],
    tonesHeading: "Quattro toni, nove voci",
    tones: [
      { title: "Default", body: "Equilibrato e colloquiale." },
      {
        title: "Casual & Witty",
        body: "Un amico con un mezzo sorriso ironico. Battute asciutte, un filo di irriverenza.",
      },
      { title: "Direct & Sharp", body: "Parole semplici. Frasi brevi. Prima il punto." },
      { title: "Energetic", body: "Verbi vividi e ritmo veloce. Mai affannato." },
    ],
    voices:
      "Il tono cambiava il modo in cui il copione era scritto. La voce cambiava chi lo leggeva: Alloy, Ash, Coral, Echo, Fable, Nova, Onyx, Sage o Shimmer. Gli argomenti delicati mantenevano un registro sobrio, qualunque fosse il tono scelto.",
    pipelineHeading: "Come nasceva un episodio",
    pipeline: [
      { title: "Smistare", body: "Ogni articolo veniva assegnato a un tema." },
      {
        title: "Pianificare",
        body: "Gli articoli diventavano capitoli, ciascuno con un budget di parole.",
      },
      { title: "Scrivere", body: "Un capitolo alla volta, a partire dai suoi articoli." },
      {
        title: "Assemblare",
        body: "Si rivedevano i raccordi e si tagliavano i fatti ripetuti.",
      },
      {
        title: "Aprire",
        body: "L’introduzione arrivava per ultima, così poteva dire che cosa conteneva davvero l’episodio.",
      },
      {
        title: "Verificare",
        body: "Nel copione si cercavano le frasi fatte dell’IA e le abbreviazioni che la voce avrebbe letto male.",
      },
      { title: "Narrare", body: "Un modello vocale leggeva il copione finito." },
    ],
    screensHeading: "L’app",
    screens: {
      "queue-empty":
        "La coda vuota di Wren, con tre modi per salvare: email, menu di condivisione e Chrome.",
      player:
        "Il player di Wren, con due episodi nei colori dei rispettivi temi. I titoli sono oscurati.",
      tone: "L’impostazione del tono, con Casual & Witty selezionato.",
      voice: "L’impostazione della voce, con Nova scelta tra nove voci.",
      "format-time":
        "L’impostazione del formato: un episodio alla volta, della durata scelta, oppure uno per tema.",
    },
    dataHeading: "Che fine hanno fatto i dati",
    data: "I servizi di Wren sono spenti. Ogni account, articolo salvato ed episodio è stato cancellato. Niente in questa pagina raccoglie dati.",
  },
} satisfies typeof En.workSection;
