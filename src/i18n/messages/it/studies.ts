import type * as En from "../en/studies";

// Testo dei casi di studio in italiano. Stessa forma dell’inglese. Le schermate di prodotto
// ricreate, le demo e le figure restano in inglese (lang="en").
export const studies = {
  internationalization: {
    title: "Internazionalizzazione a Klaviyo",
    description:
      "Come un’iniziativa di design system ha fermato un prodotto prima che uscisse rotto in tedesco, e le impostazioni, i formati e il flusso di traduzione che ne sono nati.",
    role: "Strategia di design, Design Lead, design operativo, People Leader, responsabile di un’iniziativa aziendale (uno di tre)",
    timelineLabel: "Dicembre 2022 – ottobre 2024",
    milestones: [
      "Avvio ufficiale e abilitazione i18n del design system",
      "Scelta del fornitore, framework, strumenti e assunzioni",
      "Supporto trasversale all’ingegneria per il lancio in francese",
      "Altre cinque lingue: tedesco, portoghese, coreano, spagnolo, italiano",
      "I clienti localizzano per i propri clienti",
    ],
    blocks: {
      overview: {
        heading: "Panoramica",
        body: [
          "Il lavoro è andato da un primo audit, a dicembre 2022, a sette lingue attive a ottobre 2024.",
          [
            "All’inizio era un’aspettativa informale di ",
            { term: "i18n" },
            " dentro l’azienda, prima di diventare un’iniziativa ufficiale nel Q4 2023. In previsione, il team del design system aveva già iniziato ad allineare il lavoro sui componenti alla ",
            { term: "globalization" },
            ", così che, quando l’iniziativa fosse diventata ufficiale, il prodotto non partisse da zero.",
          ],
          "Una volta che l’iniziativa è diventata ufficiale, mi sono occupato di definire che cosa avrebbe significato l’internazionalizzazione per il team di design in particolare: quali pattern dovevano cambiare, quali linee guida ancora non esistevano e come il lavoro di design sarebbe stato valutato da lì in avanti.",
        ],
      },
      "pre-ipo-audit": {
        heading: "Audit pre-IPO",
        body: [
          "In vista dell’IPO, la leadership voleva una base chiara di dove fosse il prodotto. L’audit è stato esteso a tutte le superfici pubbliche, su quattro fronti: prestazioni (punteggi Lighthouse), adozione del design system, internazionalizzazione e accessibilità.",
          "Ha coperto 175 pagine dell’app. I siti di marketing e di supporto sono stati valutati solo per l’accessibilità. La tabella qui sotto ha la stessa forma di quella reale, con pagine e valori inventati.",
          "Ho pubblicato i risultati in una dashboard. L’internazionalizzazione era uno dei quattro fronti, e l’audit ha mostrato quanta parte del prodotto presupponeva ancora una sola lingua e un solo locale.",
          [
            "Il resto di questo studio racconta che cosa ne è uscito: le linee guida adottate dal team (basate su regole reali e pubblicate; provate le demo qui sotto), e le impostazioni e il flusso di ",
            { term: "translation" },
            " di cui il prodotto aveva bisogno per agire davvero su un ",
            { term: "locale" },
            " scelto.",
          ],
        ],
        midFigure:
          "Una tabella di audit ricreata con dieci pagine inventate. Ogni riga mostra la quota di componenti del design system, il numero di problemi di spaziatura da destra a sinistra, se il testo tedesco veniva tagliato, il numero di problemi di accessibilità e un punteggio di prestazioni.",
      },
      kickoff: {
        heading: "Il primo audit",
        body: [
          "Ho iniziato solo dal prodotto. Ho portato l’interfaccia in tedesco con la traduzione automatica e ho provato l’esperienza in prima persona per capire dove iniziava a rompersi.",
          "L’audit ha portato subito a galla i problemi. Pulsanti troncati a metà parola. Menu a tendina inseriti nelle frasi rimasti isolati quando la frase cambiava ordine. Numeri che mantenevano il formato statunitense a prescindere dal locale.",
        ],
      },
      "text-expansion-demo": {
        intro: [
          "La singola fonte più grande di nuovi bug. Il solo tedesco può essere più lungo di oltre l’80% rispetto alla stringa inglese di partenza. Una traduzione troncata non solo ha un brutto aspetto: può dire in silenzio un’altra cosa.",
        ],
        staticCaption:
          "La coppia di stringhe inglese/tedesco è mostrata a larghezza piena, senza troncamenti, accanto alla tabella dei livelli di espansione del W3C.",
      },
      "word-order-demo": {
        intro: [
          "Inserire un controllo attivo dentro una frase presuppone che l’ordine delle parole non cambi mai. Invece cambia, di continuo, da una lingua all’altra.",
        ],
        staticCaption:
          "La frase inglese con il suo controllo incorporato è mostrata correttamente; il pattern corretto è sotto.",
      },
      "formatting-demo": {
        intro: [
          [
            "Numeri, percentuali e valute non si limitano a essere tradotti: si riformattano in base al ",
            { term: "locale" },
            ". Questa tabella è attiva: chiama l’API di formattazione del tuo browser, la stessa che usa il prodotto.",
          ],
        ],
        staticCaption:
          "La tabella mostra cifre inglesi (en-US) già formattate per numero, percentuale, valuta e valuta compatta.",
      },
      "flags-demo": {
        intro: [
          "Una bandiera rappresenta un paese. Non ha mai rappresentato in modo affidabile una lingua, e trattare le due cose come intercambiabili causa problemi reali.",
        ],
        staticCaption:
          "L’esempio con le bandiere dei paesi e l’elenco di lingue corretto, solo testo, sono mostrati in forma statica.",
      },
      "design-work-intro": {
        heading: "Design della fase 1",
        navLabel: "Design della fase 1",
        body: [
          [
            "Le linee guida intercettano i problemi dentro i singoli componenti. La prima costruzione strutturale è stata il modello di ",
            { term: "locale" },
            " stesso: dove vive l’impostazione della lingua e a chi si applica. Due livelli, un valore predefinito dell’organizzazione e un’impostazione personale che lo sostituisce, ciascuno con un’anteprima in tempo reale prima di salvare.",
          ],
        ],
      },
      "org-settings-segment": {
        title: "Impostazioni dell’organizzazione",
        steps: [
          {
            caption:
              "La lingua aziendale imposta il valore predefinito per ogni nuovo collega che entra in questo account.",
            narrationText:
              "La lingua aziendale imposta il valore predefinito per ogni nuovo collega che entra in questo account.",
          },
          {
            caption:
              "Passarla al francese cambia ciò che vede per impostazione predefinita ogni nuova iscrizione, non solo questo utente.",
            narrationText:
              "Passarla al francese cambia ciò che vede per impostazione predefinita ogni nuova iscrizione, non solo questo utente.",
          },
          {
            caption:
              "Il formato aziendale è separato: controlla come ogni rapporto mostra numeri, date e valute.",
            narrationText:
              "Il formato aziendale è separato: controlla come ogni rapporto mostra numeri, date e valute.",
          },
          {
            caption:
              "Impostato su Francia, ogni rapporto dell’account passa alle convenzioni di formattazione francesi.",
            narrationText:
              "Impostato su Francia, ogni rapporto dell’account passa alle convenzioni di formattazione francesi.",
          },
          {
            caption: "L’anteprima si aggiorna subito, prima che qualcuno confermi la modifica.",
            narrationText:
              "L’anteprima si aggiorna subito, prima che qualcuno confermi la modifica.",
          },
          {
            caption: "Ancora separato: in quali lingue si può davvero tradurre il contenuto?",
            narrationText: "Ancora separato: in quali lingue si può davvero tradurre il contenuto?",
          },
          {
            caption:
              "Qui sono selezionati francese e tedesco: sono le sole lingue che il flusso email offrirà più avanti in questo studio.",
            narrationText:
              "Qui sono selezionati francese e tedesco: sono le sole lingue che il flusso email offrirà più avanti in questo studio.",
          },
          {
            caption: "Salva applica ogni modifica a tutta l’organizzazione.",
            narrationText: "Salva applica ogni modifica a tutta l’organizzazione.",
          },
          {
            caption:
              "Salvato. L’organizzazione ora usa il francese come predefinito, con formati francesi.",
            narrationText:
              "Salvato. L’organizzazione ora usa il francese come predefinito, con formati francesi.",
          },
        ],
      },
      "personal-settings-segment": {
        title: "Impostazioni personali",
        steps: [
          {
            caption:
              "Le impostazioni personali sostituiscono il valore aziendale, ma solo per questo account.",
            narrationText:
              "Le impostazioni personali sostituiscono il valore aziendale, ma solo per questo account.",
          },
          {
            caption: "Questo collega preferisce il tedesco. Nessun altro nel team ne è toccato.",
            narrationText:
              "Questo collega preferisce il tedesco. Nessun altro nel team ne è toccato.",
          },
          {
            caption:
              "Il suo formato personale segue la stessa sostituzione: convenzioni tedesche per date, numeri e valute.",
            narrationText:
              "Il suo formato personale segue la stessa sostituzione: convenzioni tedesche per date, numeri e valute.",
          },
          {
            caption:
              "L’anteprima riflette la sua scelta personale, indipendente dal valore dell’organizzazione impostato poco fa.",
            narrationText:
              "L’anteprima riflette la sua scelta personale, indipendente dal valore dell’organizzazione impostato poco fa.",
          },
          {
            caption:
              "Salvato. Questo account ora legge in tedesco mentre il resto dell’organizzazione usa il francese.",
            narrationText:
              "Salvato. Questo account ora legge in tedesco mentre il resto dell’organizzazione usa il francese.",
          },
        ],
      },
      "phase-1-impact": {
        heading: "Impatto della fase 1",
        navLabel: "Impatto della fase 1",
        body: [
          [
            "Il francese è uscito per primo, da solo, nel Q2 2024, la prima lingua non inglese mai offerta dalla piattaforma. Girava direttamente sul modello descritto sopra: un valore predefinito dell’organizzazione, impostazioni personali e una formattazione che seguiva il ",
            { term: "locale" },
            " invece della stringa di partenza.",
          ],
          "La risposta è stata immediata. Nella conference call sui risultati del Q2 2024, Klaviyo ha indicato la Francia come il paese in più rapida crescita per nuovo business in quel trimestre, collegando la tendenza al lancio in francese. Nello stesso trimestre gli SMS sono arrivati in altri paesi.",
        ],
        calloutFigure: "65%",
        calloutText:
          "di crescita trimestrale del nuovo business dalla Francia nel trimestre in cui è uscito il prodotto in francese.",
        calloutSource: "Conference call sui risultati Klaviyo, Q2 2024",
      },
      "phase-2-designs": {
        heading: "Design della fase 2",
        navLabel: "Design della fase 2",
        body: [
          "Con il francese dimostrato, il lavoro si è esteso su due fronti. Altre cinque lingue, tedesco, portoghese, coreano, spagnolo e italiano, sono arrivate insieme, per un totale di sette a ottobre 2024.",
          [
            "Il problema di design più grande era il secondo fronte: permettere ai clienti di localizzare i propri contenuti per il proprio pubblico, non solo l’interfaccia dell’app in cui lavoravano. Il caso più chiaro è l’email, dove un marketer scrive una campagna per una lista multilingue e ha bisogno che ogni ",
            { term: "translation" },
            " resti allineata alla fonte mentre questa cambia. Il flusso qui sotto lo percorre, dalla scelta delle lingue fino a individuare una traduzione diventata obsoleta.",
          ],
        ],
      },
      "email-flow": {
        heading: "Flusso di traduzione delle email",
      },
      impact: {
        heading: "Impatto complessivo",
        navLabel: "Impatto complessivo",
        body: [
          "L’internazionalizzazione è uscita come fondamenta, non come funzione, e i risultati si sono composti da lì.",
          [
            "I ricavi fuori dalle Americhe sono passati da circa il 31% del totale di Klaviyo prima della quotazione al 35% nel 2025. A novembre 2024 ",
            {
              href: "https://www.fool.com/earnings/call-transcripts/2024/11/07/klaviyo-kvyo-q3-2024-earnings-call-transcript/",
              text: "la CFO ha definito le lingue locali",
            },
            " «una leva importante per portare più aziende sulla nostra piattaforma».",
          ],
          [
            "Francia, Germania e Spagna hanno fatto crescere il nuovo business di oltre il 100% su base annua nel ",
            {
              href: "https://finance.yahoo.com/news/klaviyo-inc-kvyo-q1-2025-072159084.html",
              text: "Q1 2025",
            },
            ". Questi risultati sono arrivati dopo la mia uscita e appartengono all’intera azienda.",
          ],
          "Sette lingue erano attive a ottobre 2024. Anche i team erano nuovi: Design Systems, Content Design e Internazionalizzazione sono stati costruiti da zero in questo arco di tempo, insieme al design system Ascent in cui vivono le linee guida di cui sopra.",
        ],
        calloutFigure: "~42%",
        calloutText:
          "di crescita annua dei ricavi internazionali nel 2025, più rapida dell’attività nel suo insieme.",
        calloutSource: "Conference call sui risultati Klaviyo, Q4 2025",
      },
    },
  },
  "app-shell": {
    title: "App Shell Evolution a Hi Marley",
    description:
      "Come una piattaforma assicurativa vincolata a un accordion si è guadagnata una nuova shell applicativa, con una barra di navigazione comprimibile e una barra dei dettagli ricostruita, senza spezzare la memoria muscolare degli utenti enterprise.",
    role: "Design Lead",
    timelineLabel: "Q3 2026",
    milestones: [
      "Framework delle impostazioni e standardizzazione della libreria di componenti",
      "Pagine elenco",
      "Design del thread",
      "Shell applicativa",
    ],
    blocks: {
      overview: {
        heading: "Panoramica",
        body: [
          "Il pannello accanto a ogni sinistro era un accordion, e ogni nuova funzione toglieva spazio ai dettagli del sinistro stesso. Ho ridisegnato la shell applicativa perché una sola piattaforma potesse accogliere agenti IA, workflow e partner.",
          "Il motivo del cambiamento non era estetico. La vecchia shell limitava quanto il prodotto potesse crescere.",
          "Ho progettato e specificato la shell, costruito un prototipo in codice dell’intero sistema e pianificato il rilascio e la misurazione. Team di ingegneria separati l’hanno realizzata.",
        ],
      },
      "context-strip": {
        staticDescription:
          "Una sequenza in quattro passi dal Q4 2025 al Q3 2026: impostazioni e standardizzazione della libreria di componenti (due librerie legacy ritirate su un unico design system), poi pagine elenco, poi design del thread, poi la shell applicativa, ordinate di proposito dalle aree meno usate dell’app verso le più critiche, così che l’approccio fosse provato dove il rischio era più basso prima di arrivare al cuore.",
      },
      "state-early-2025": {
        heading: "Lo stato di Hi Marley a inizio 2025",
        navLabel: "Inizio 2025",
        body: [
          "A inizio 2025 il prodotto era una piattaforma di messaggistica per sinistri con cui i periti conversavano via SMS con gli assicurati, per ridurre le telefonate e migliorare l’esperienza dell’assicurato con risposte più tempestive.",
        ],
      },
      "shell-before": {
        caption: "La shell a inizio 2025, schermate reali da un account demo interno.",
        staticDescription:
          "Cinque schermate reali della shell applicativa di Hi Marley com’era a inizio 2025, scorribili con i controlli Indietro/Avanti: la posta in arrivo e la scheda Dettagli; la scheda Dettagli in modalità modifica; la scheda Gestisci, con partecipanti e visibilità della pratica; la sezione Media, con un singolo messaggio vocale con trascrizione IA; e la finestra Crea pratica, che si apre come dialogo sull’intera shell. In tutte e cinque, il pannello destro offre solo due schede, Dettagli e Gestisci, con ogni altro tipo di informazione in competizione per lo stesso spazio.",
      },
      problem: {
        heading: "Il problema: il limite dell’accordion",
        body: [
          [
            "Il pannello destro della posta in arrivo usava un accordion. Ogni nuova capacità voluta dalla piattaforma ",
            { em: "(assistenti IA, integrazioni con partner, workflow, funzioni enterprise)" },
            " avrebbe richiesto un’altra sezione dell’accordion, e ogni aggiunta sottraeva spazio verticale ai dati. Sugli schermi più piccoli le intestazioni potevano riempire il pannello senza lasciare nulla ai dati, senza alcuna alternativa.",
          ],
          "L’accordion era l’esigenza principale, ma anche la shell aveva accumulato debito. Lo spazio riservato in alto e a sinistra di ogni pagina era in gran parte inutilizzato.",
        ],
        list: [
          "Circa il 10% della pagina è dedicato alla navigazione a 1800 × 1169, e la quota cresce sugli schermi più piccoli.",
          "La maggior parte degli utenti ha solo 2 o 3 voci di navigazione, lasciando molto spazio inutilizzato.",
          "Le call to action (CTA) globali erano accanto a quelle specifiche della pratica.",
          "Il logo sembrava cliccabile ma non faceva nulla.",
          "Le icone si erano disallineate in tutta l’app.",
          "Le etichette non avrebbero retto alla traduzione mentre il prodotto si avvicinava al Canada.",
        ],
        subheading: "Problema secondario",
        midFigure:
          "Uno schema di pagina rettangolare con barra superiore e rail sinistra ombreggiate, che mostra come la navigazione occupasse circa il 10% della pagina, misurata a 1800×1169.",
        sideFigure:
          "Un’illustrazione con etichette del pannello destro prima: Dettagli e Gestisci come le due schede della shell, sotto righe di sezione reali (FNOL, Media, Note) e una fascia ombreggiata che mostra lo spazio davvero disponibile una volta aperta una categoria: 62%, con 5 categorie. Un controllo segmentato (richiede JavaScript) permette al visitatore di portare le categorie a 7, 8 o 9, e la quota disponibile scende a ogni passo: 40%, 30%, 19%.",
      },
      "options-explored": {
        heading: "Opzioni esplorate",
        navLabel: "Opzioni esplorate",
        body: [],
      },
      "options-explored-figure": {
        staticDescription:
          "Tre opzioni esplorate, ciascuna con descrizione, elenco dei pro, elenco dei contro, una verifica rispetto a cinque criteri di successo e un diagramma schematico. Accordion con scorrimento: i pro sono la familiarità, la modifica minima all’ingegneria, ogni categoria visibile; i contro sono che espandere/comprimere sposta il contenuto e che azioni e contenuto si mescolano; soddisfa solo «ogni categoria visibile». Pulsanti di navigazione verticali: i pro sono l’altezza piena del pannello, nessuno spostamento del layout, etichette chiare; i contro sono che le etichette di testo competono con il contenuto al crescere delle categorie e che manca un posto separato per le azioni; soddisfa «nessuno spostamento del layout», «ogni categoria visibile» e «altezza piena del pannello». Menu a tendina sul titolo: i pro sono il minimo ingombro, la scalabilità a qualsiasi numero, un solo controllo da imparare; i contro sono che nasconde l’elenco completo delle categorie e che i badge non sono visibili finché non lo si apre; soddisfa «nessuno spostamento del layout», «azioni separate», «scala oltre 20 categorie» e «altezza piena del pannello». Nessuna delle tre soddisfaceva tutti i criteri.",
      },
      "design-handoff": {
        heading: "Consegna del design",
        navLabel: "Consegna del design",
        body: [
          "È stata una consegna di design completa: team di ingegneria distinti hanno costruito gran parte della shell su una specifica scritta. Quella che segue è la specifica: struttura, stati e i token esatti su cui l’ingegneria ha costruito. Poiché l’accessibilità è una carenza dell’app, sono state fornite descrizioni aggiuntive per guidare il codice e garantire la conformità WCAG.",
        ],
      },
      "design-handoff-figure": {
        staticDescription:
          "Sette esportazioni reali dalla specifica del design system della shell, scorribili con i controlli Indietro/Avanti. Struttura del pannello Dettagli: la struttura dei punti di riferimento ARIA del pannello, la regione etichettata, il titolo con live region, la tablist verticale collegata a pannelli nascosti/visibili. Elementi del pannello Dettagli: ogni misura nell’intestazione e nell’elenco delle schede del pannello legata a un design token, più gli stati base/hover/attivo di una voce dell’elenco schede. Navigazione prima e dopo: la vecchia colonna di navigazione a sinistra accanto alla nuova barra laterale comprimibile, con callout numerati corrispondenti fino al menu del profilo e all’overlay del Resource Center. Contenitori di navigazione: le larghezze compressa ed espansa della barra laterale, le sue tre zone verticali (alto, centro, basso) e il nome di classe del contenitore a cui ciascuna corrisponde. Zona alta: il logo, il pulsante crea, la voce di navigazione e il gruppo di navigazione, ciascuno negli stati compresso, espanso, hover e attivo, con note sul markup e su ARIA. Zona centrale: i sei stati del comando di compressione/espansione, più il markup del pulsante sottostante. Zona bassa: l’interruttore del suono, il comando di aiuto e il comando del profilo utente, ciascuno negli stati compresso ed espanso con hover, più il markup della navigazione secondaria.",
      },
      solution: {
        heading: "La soluzione",
        body: [],
      },
      "shell-after": {
        caption:
          "La nuova shell, su una schermata reale di un account demo interno. Viene rilasciata a tutti gli assicuratori a gennaio 2027.",
        staticDescription:
          "Una schermata reale della nuova shell di Hi Marley: la rail di navigazione dell’applicazione a sinistra ridotta alle icone, una posta in arrivo e un thread di pratica al centro, e a destra una barra verticale di icone delle sezioni accanto a un unico pannello Dettagli a tutta altezza (Informazioni sul cliente, Dettagli della pratica e Dettagli dell’incidente) con spazio per respirare e un’area di azioni comuni in fondo.",
      },
      risk: {
        heading: "Gestire il rischio",
        body: [
          "La parte difficile di un cambio di shell non è il design: è rilasciarlo a utenti enterprise che hanno memorizzato dove si trova ogni cosa. Per questo i cambiamenti sono stati ordinati in base al disturbo alla memoria posizionale: il costo cognitivo di spostare qualcosa che la mano dell’utente già conosce.",
          "Gli spostamenti a più alto rischio sono la collocazione di Crea pratica e delle azioni sulla pratica, perché le persone le cercano senza guardare.",
          "Per tenere d’occhio proprio gli spostamenti a più alto rischio, i report di Pendo e Datadog sono stati impostati prima del rilascio, confrontando le analisi precedenti alla modifica con le aspettative successive, così che una regressione emergesse subito e non dopo i reclami di molti assicuratori.",
        ],
      },
      "risk-tiers": {
        staticDescription:
          "Tre livelli di rischio, ordinati in base al disturbo alla memoria posizionale. Alto: spostamenti per cui gli utenti hanno memoria muscolare (Crea pratica e azioni sulla pratica), gestiti con attenzione e assorbiti da un rilascio solo interno. Medio: consolidamenti che uniscono aree senza spostarne i comandi. Basso: sostituzioni di componenti che mantengono la stessa posizione e lo stesso flusso.",
      },
      outcome: {
        heading: "Risultato",
        body: [
          "La navigazione passa da circa il 10% della pagina al 2,5% quando è compressa. La nuova shell viene rilasciata a tutti gli assicuratori a gennaio 2027, con un interruttore che gli amministratori di ogni assicuratore possono riportare indietro.",
          "La shell non è mai stata un obiettivo in sé: era ciò che stava tra la piattaforma e l’espansione: agenti IA, workflow, partner di rete. Nessuno di questi stava dentro un accordion.",
          "L’asticella per il rilascio è volutamente difensiva: nessuna diminuzione della velocità o del successo delle attività per gli utenti esistenti durante la transizione.",
          "Quell’asticella è un obiettivo, non ancora un risultato. I dati prima e dopo arriveranno dal rilascio stesso.",
          "Il primo passo ha già dei risultati. Un anno dopo il lancio delle nuove impostazioni, altri ingegneri avevano costruito due terzi delle pagine delle impostazioni sullo stesso framework. Spostare la posta in arrivo sulla nuova libreria di componenti ha ridotto il download all’avvio dell’app da 449 KB a 335 KB, compressi.",
          "Eliminare le vecchie librerie e il vecchio codice delle impostazioni ha tolto circa 250 KB di codice compresso, più di un decimo del codice dell’app. Faceva parte di un’accelerazione più ampia: il download all’avvio è sceso da 4,0 MB a 0,6 MB tra maggio 2025 e dicembre 2026. Le modifiche a font e librerie di componenti valgono circa 1,6 MB di quel calo, e il lavoro dell’ingegneria sui tempi di caricamento la maggior parte del resto.",
          "Nel test Lighthouse del team di luglio 2025, il contenuto principale della posta in arrivo si è caricato in 1,9 secondi, contro 5,4. Il risultato viene dal progetto dell’ingegneria sui tempi di caricamento, che comprendeva lo snellimento della vecchia libreria di componenti.",
        ],
      },
    },
  },
} satisfies typeof En.studies;

export const glossary = {
  i18n: {
    label: "internazionalizzazione (i18n)",
    definition:
      "Progettare e costruire un prodotto in modo che POSSA essere adattato a lingue e regioni diverse senza altro lavoro di ingegneria. Il lavoro di base, non la traduzione in sé.",
  },
  l10n: {
    label: "localizzazione (l10n)",
    definition:
      "Adattare un prodotto internazionalizzato a un locale specifico: tradurre il testo, adeguare la formattazione e rispettare le convenzioni culturali di quel mercato.",
  },
  globalization: {
    label: "globalizzazione",
    definition:
      "La capacità più ampia di operare su più lingue, valute e regioni insieme. Internazionalizzazione e localizzazione sono le due metà che portano fin lì.",
  },
  translation: {
    label: "traduzione",
    definition:
      "Convertire un testo scritto da una lingua a un’altra, nel modo più preciso possibile.",
  },
  locale: {
    label: "locale",
    definition:
      "Una specifica combinazione di lingua e regione (ad es. fr-CA è il francese usato in Canada). Lingue e paesi non corrispondono uno a uno.",
  },
} satisfies typeof En.glossary;

export const study = {
  caseStudy: "Caso di studio",
  company: "Azienda",
  role: "Ruolo",
  timeline: "Tempi",
  timelineLabel: "Cronologia del progetto",
  timelineRange: "{from} – {to}",
  seeItBreak: "Guarda come si rompe",
  textExpansion: "Espansione del testo",
  wordOrder: "Ordine delle parole",
  formatting: "Formattazione",
  culturalElements: "Elementi culturali",
  needsScripting: "(la versione interattiva richiede JavaScript.)",
  screensNote: "Le schermate di prodotto in questo studio sono mostrate in inglese.",
  player: {
    prev: "◁ Indietro",
    next: "Avanti ▷",
    pause: "❚❚ Pausa",
    play: "▷ Avvia la dimostrazione",
    restart: "↻ Ricomincia",
    stop: "◻ Ferma",
    transcript: "Trascrizione",
    stepThrough: "Passo dopo passo",
    playing: "In riproduzione",
    paused: "In pausa",
    complete: "Completato",
    interactive: "Interattivo",
    live: "{status} (passo {n} di {total}): {caption}",
  },
} satisfies typeof En.study;
