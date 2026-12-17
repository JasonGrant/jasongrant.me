import type * as En from "../en/work-olllo-the-honest-post-mortem";

// The Italian text of the olllo post-mortem. A machine translation of the English file of the
// same name, labelled as such on the site.
export const theHonestPostMortem = {
  "i-shipped-a-real-problem-and-nobody-showed-up":
    "Ho rilasciato un problema reale e nessuno si è presentato",
  "p-1":
    "Il post-mortem di olllo, uno strumento per le valutazioni delle prestazioni e per tenere traccia dei traguardi, che ho costruito da solo in quattro mesi e chiuso a marzo 2026.",
  "figure-1": {
    alt: "Grafico a linee della retention della coorte A, che cala settimana dopo settimana.",
    description:
      "Curva di retention della coorte A. La settimana zero parte dal 90%, scende al 50% entro la settimana uno (un precipizio di 40 punti, annotato in corallo), poi al 40% alla settimana due e al 30% alla settimana tre, con una coda piatta al 30% (tre su dieci) fino alla settimana quattro.",
  },
  opening: "Apertura",
  "p-2":
    "Le persone mi dicevano che era un problema reale. In ogni conversazione. Valutazioni delle prestazioni che sembravano arbitrarie. Incontri 1:1 da cui non emergeva nulla. Il panico delle 9 di sera, quando si cerca di ricostruire sei mesi di lavoro la notte prima della scadenza dell’autovalutazione.",
  "p-3":
    "Ho costruito olllo per risolverlo. Funziona. Chi l’ha provato ha detto che funziona. Anche tolta la barriera del prezzo, quasi nessuno si è presentato a usarlo con costanza.",
  "p-4":
    "Questa è la parte del caso di studio in cui avrei dovuto avere una risposta pulita sul perché. Non ce l’ho. Quello che ho è una serie di segnali che ho letto bene, una serie che ho minimizzato e una decisione, presa a marzo 2026, di smettere di costruire e iniziare a scrivere di ciò che avevo imparato.",
  "p-5":
    "L’analogia più vicina è l’app per il fitness o per dimagrire. Le persone sanno esprimere l’obiettivo con chiarezza. Dicono, con convinzione, che la salute è importante. Si iscrivono. Ma non si presentano a fare il lavoro, non in numeri su cui si possa reggere un’azienda. olllo stava in quella categoria, e i segnali erano lì nei dati prima che mi concedessi di leggerli.",
  "the-bet": "La scommessa",
  "p-6":
    "L’ipotesi era semplice. Se non si ricorda il proprio lavoro non lo si può far valere, e la carriera cresce più lentamente di quanto l’impegno meriti. Il copione che ho scritto per il primo video su YouTube lo argomenta con chiarezza: nomina il recency bias, cita Kahneman, inquadra il problema come memoria e non come motivazione. Ci credevo quando l’ho scritto. Ci credo ancora.",
  "p-7":
    "La scommessa sugli utenti era che annotare ogni giorno con poco attrito, con il rinforzo di una riflessione settimanale e di riepiloghi trimestrali, avrebbe costruito nel tempo un dossier capace di rendere drasticamente meno stressanti valutazioni, 1:1 e discussioni sullo stipendio.",
  "p-8":
    "La scommessa sul business era più ristretta: che abbastanza persone sentissero questo problema in modo così acuto da pagare circa 8 $ al mese con un piano annuale (96 $ l’anno prima dello sconto beta) per uno strumento che sostituisse l’app di note o il Google Doc improvvisato che già gestivano male.",
  "p-9":
    "La prima scommessa aveva ragione sul problema e torto sul comportamento. Annotare ogni giorno rende solo se ci si presenta ogni giorno, e la retention della coorte A dice che per lo più non succede. La seconda scommessa poggiava sulla prima, e sono cadute insieme.",
  "what-i-built": "Cosa ho costruito",
  "p-10":
    "Quattro mesi di lavoro in solitaria. I dettagli completi dell’architettura sono in <a1>Architettura in solitaria</a1>; in breve:",
  "list-1": [
    "Una web app Next.js 16 con onboarding, riflessioni, obiettivi e monitoraggio dei traguardi",
    "Un’app mobile React Native con registrazione vocale, che trascrive l’audio ed estrae annotazioni strutturate in formato STAR",
    "Una PWA per la superficie intermedia",
    "Un flusso di riflessione multi-agente che usa Claude Sonnet e Haiku in chiamate divise per fascia",
    "L’infrastruttura che quasi tutti i prodotti fatti da una persona sola saltano: rate limiting, feature flag, autenticazione delle email, gestione dei consensi, meccanismi di referral, lista d’attesa, accessi gratuiti per sempre (la storia completa dello stack di crescita è in <a2>Growth engineering</a2>)",
  ],
  "p-11":
    "38 feature branch numerati e rilasciati, ciascuno vincolato a un flusso di lavoro speckit che richiedeva specifica, chiarimenti, piano, task e un passaggio di analisi prima dell’implementazione. La storia della disciplina è in <a3>La cultura come codice</a3>.",
  "p-12": "La cosa funzionava. Su questo non si discute.",
  "what-14-people-said-they-wanted": "Cosa hanno detto di volere 14 persone",
  "p-13":
    "Nella lista d’attesa c’erano 30 persone. Quattordici hanno compilato il questionario, e lo schema delle risposte era abbastanza coerente: avrei dovuto leggerci più significato di quanto abbia fatto.",
  "p-14":
    "Chi rispondeva era, nel caso più tipico, un individual contributor senior in una grande azienda: ingegneri e designer di livello staff, più una fascia di persone in transizione di carriera. Due terzi avevano saputo di olllo da LinkedIn o da una segnalazione diretta; quasi nessuno era arrivato da una ricerca o da un canale di contenuti che non avessi alimentato io stesso.",
  "p-15":
    "Il problema che nominavano era reale ed espresso con chiarezza: valutazioni delle prestazioni, colloqui e aggiornamenti del CV, pianificazione settimanale e quel momento ricorrente da sindrome dell’impostore, «ma a cosa ho lavorato davvero?». Sei persone hanno citato espressamente le valutazioni. Sette i colloqui. A ogni livello di ruolo, il quadro reggeva.",
  "p-16":
    "Quello che chiedevano di costruire era un registro ordinato dei successi in cui cercare in seguito, una storia professionale pronta per una promozione e spunti di riflessione settimanali capaci di far emergere degli schemi. Il monitoraggio degli obiettivi e un «annota un successo» da trenta secondi avevano entrambi punteggi alti. Nei quattro punteggi di interesse nessuna funzione dominava: chi rispondeva voleva l’insieme, non un suo pezzo.",
  "p-17":
    "Cosa li avrebbe fermati, a loro dire, è la parte su cui ruota questo post-mortem. I primi ostacoli, in ordine: <em>troppa fatica per annotare le cose</em>, <em>non voglio un altro strumento da mantenere</em>, <em>non so bene cosa scrivere</em>, <em>non mi ricorderei di tornare</em>. Qua e là, timori per la privacy. <strong>Il prezzo non era tra i primi ostacoli. L’abitudine e l’inerzia sì.</strong> Avrei dovuto sentirlo molto più forte di come l’ho sentito.",
  "figure-2": {
    alt: "Grafico a barre dei sette ostacoli che le persone hanno indicato nel questionario.",
    description:
      "Grafico a barre orizzontali dei sette ostacoli del questionario, etichettati ABITUDINE, ALTRO o PREZZO. Troppa fatica per annotare le cose 10 su 14 (ABITUDINE). Non voglio un altro strumento da mantenere 8 su 14 (ABITUDINE). Non so bene cosa scrivere 7 su 14 (ABITUDINE). Non mi ricorderei di tornare 7 su 14 (ABITUDINE). Timori per la privacy 4 su 14 (ALTRO). Non so se mi fiderei dell’IA 3 su 14 (ALTRO). Prezzo 2 su 14 (PREZZO). Sotto, tre riquadri: gli ostacoli di abitudine occupano quattro dei primi quattro posti (nessuno riguarda il costo), il prezzo è ultimo su sette (togliere la barriera del prezzo non ha cambiato la forma della curva) e lo schema fa pensare a una vitamina più che a un antidolorifico: le persone hanno espresso il problema, ma non la disponibilità a fare il lavoro.",
  },
  "p-18":
    "Le risposte alla domanda della bacchetta magica, parafrasate: <em>«Individuare un percorso di carriera e prepararmi ad avere successo.» «Tenere vivo il mio interesse: troppo spesso le cose su cui voglio lavorare si spengono.» «Spingermi a sviluppare l’abitudine.» «Aiutarmi a indirizzare le energie verso il massimo impatto, per me, non per la mia azienda.»</em> Letti nell’insieme, questi desideri descrivono un prodotto di coaching più che uno di monitoraggio. olllo era un prodotto di monitoraggio.",
  "p-19":
    "Il questionario dava una lettura chiara e utile. Le priorità tra le funzioni erano visibili. Lo era anche il segnale sulla disponibilità a impegnarsi, ed era più debole di quanto allora mi concedessi di vedere.",
  "the-signals-i-saw-clearly": "I segnali che ho visto chiaramente",
  "p-20": "I numeri, a marzo 2026:",
  "figure-3": {
    alt: "Funnel da 30 iscritti alla lista d’attesa a 14 questionari, 11 account, 5 configurati, 3 attivi e nessun pagante.",
    description:
      "Funnel delle due coorti combinate, in sei passi. Passo uno, iscrizioni alla lista d’attesa: 30 su 30 (cima del funnel). Passo due, questionari completati: 14 su 30 (47% mantenuto). Passo tre, account creato: 11 su 30 (37% mantenuto). Passo quattro, onboarding completato: 5 su 30 (45% mantenuto). Passo cinque, attivi alla settimana quattro: 3 su 30 (60% mantenuto). Passo sei, conversione a pagamento: 0 su 30 (0% mantenuto). Sotto, tre riquadri leggono il funnel come cima del funnel da 30 a 14 (forte, grazie a una rete personale), attivazione da 11 a 5 (metà degli account non è mai arrivata al valore) e abitudine da 5 a 3 (sette su dieci avevano smesso di annotare entro la settimana quattro).",
  },
  "table-1": {
    caption: "I segnali che ho visto chiaramente",
    header: ["Metrica", "Valore"],
    rows: [
      ["Iscrizioni alla lista d’attesa", "30"],
      ["Questionari completati", "14 (47%)"],
      [
        "Coorte A, su invito (senza pagamento, n=10): account creato → onboarding completato → attivi a 1 mese",
        "9 / 5 / 3",
      ],
      [
        "Coorte B, su invito (barriera Stripe, n=20): account creato → onboarding completato → attivi a 1 mese",
        "2 / 0 / 0",
      ],
      ["Conversioni a pagamento", "0"],
    ],
  },
  "figure-4": {
    alt: "Due funnel affiancati: la coorte gratuita e la coorte a cui è stata chiesta una carta.",
    description:
      "I funnel delle due coorti, affiancati. A sinistra la coorte A (senza barriera del prezzo, n=10): invitati 10, account creato 9, onboarding completato 5, attivi a un mese 3, paganti 0. A destra la coorte B (barriera Stripe, beta a 48 $ l’anno, n=20): invitati 20, account creato 2, onboarding completato 0, attivi a un mese 0, paganti 0. Il riquadro in fondo dà la lettura: calo del 90% al campo della carta di credito nella coorte B, calo del 70% entro la settimana quattro nella coorte A. Il prezzo era il fallimento visibile. L’impegno era quello più profondo.",
  },
  "p-21":
    "La divisione in coorti era l’esperimento naturale, e il funnel della coorte B (diciotto utenti su venti se ne vanno davanti al campo della carta di credito, i due che l’hanno inserita non finiscono mai l’onboarding) è la risposta leggibile alla domanda «le persone pagheranno per questo?». <a4>Growth engineering</a4> descrive nel dettaglio il disegno delle coorti e gli strumenti di misura. La versione che conta per il post-mortem: anche senza la barriera del prezzo, metà della coorte A ha completato l’onboarding e tre su dieci annotavano ancora ogni settimana un mese dopo. Quel numero è un vero segnale di product fit in un campione minuscolo, e non è un numero su cui un prodotto possa costruire un’azienda.",
  "figure-5": {
    alt: "La scheda prezzi della beta accanto a note sull’impegno che chiedeva alle persone.",
    description:
      "Composizione a due colonne. A sinistra, la scheda prezzi Starter della beta: «Tutto ciò che serve per seguire e far crescere la tua carriera.» 96 $ l’anno barrato, 48 $ l’anno come prezzo beta. Prova gratuita di 60 giorni, 50% di sconto per 12 mesi, 2 mesi gratis con il piano annuale. Elenco delle funzioni: traguardi illimitati, monitoraggio degli obiettivi di carriera, riflessioni settimanali con l’IA, generazione di storie STAR, esportazione dei dati in qualsiasi momento, supporto email prioritario. Sotto, un’etichetta color corallo dice «18 / 20 se ne sono andati qui.» CTA: Iscriviti alla lista d’attesa. A destra, tre pannelli impilati: «Cosa richiedeva l’impegno» (prova gratuita di 60 giorni prima di qualsiasi addebito, 50% di sconto sul prezzo pieno bloccato per un anno, altri due mesi gratis con il piano annuale, disdetta in qualsiasi momento), «La lettura» in corallo (il muro non era il prezzo, era l’impegno) e «Barriera Stripe · Risultato» (2 carte inserite, 0 onboarding completati, 0 paganti).",
  },
  "figure-6": {
    alt: "Grafico a linee della retention per gli iscritti di ogni settimana.",
    description:
      "Curva di retention per coorte settimanale di iscrizione. Cinque linee seguono l’uso attivo nelle settimane successive: Settimana 1 della beta (16 dic, 20%), Settimana 2 (23 dic, 18%), Settimana 3 (13 gen, 20%), Settimana 4 (27 gen, 20%), Settimana 5 (17 feb, 22%). Tutte e cinque partono dal 100% alla settimana zero, si separano alle settimane uno e due mentre le modifiche all’onboarding spostano il dato iniziale, poi convergono alla settimana tre in una fascia ombreggiata, «convergenza». Alla settimana quattro tutte e cinque le coorti si assestano in un intervallo stretto intorno a un minimo del 22%.",
  },
  "p-22":
    "Letto senza distogliere lo sguardo, quel funnel dice: una cima forte grazie a una rete personale, un muro netto davanti alla carta di credito e, una volta tolta la barriera, un coinvolgimento così debole che sette dei dieci della coorte gratuita avevano smesso di annotare entro la settimana quattro. Zero conversioni a pagamento su entrambi i percorsi. Il prezzo era il fallimento visibile. L’abitudine era quello più profondo.",
  "p-23":
    "Il segnale qualitativo era coerente. L’ho fissato in una nota a me stesso: <em>«Per le persone tenere traccia dei traguardi e prepararsi a 1:1 e valutazioni è un problema, ma non sembrano disposte a investirci.»</em> Quella frase è l’intero post-mortem in miniatura. Riconoscere senza investire è la definizione stessa di vitamina, non di antidolorifico: è lo schema delle app di allenamento, delle app per dimagrire, dei diari alimentari. Le persone esprimono l’obiettivo, si iscrivono per raggiungerlo e non si presentano con costanza a fare il lavoro. Ho scritto quella frase e ho continuato a costruire.",
  "the-signals-i-explained-away": "I segnali che ho minimizzato",
  "p-24": "Questa è la parte che conta.",
  "p-25":
    "La metrica con cui continuavo a rassicurarmi era il questionario stesso. Quattordici persone avevano risposto con cura a quattordici domande: non erano le risposte buttate lì di chi è vagamente interessato. La profondità e la precisione sembravano un segnale. L’errore è stato trattare un problema espresso bene come parente stretto della disponibilità a presentarsi. Sono cose diverse, e il questionario me l’aveva già detto. Alla domanda <em>cosa ti impedirebbe di usare olllo con regolarità</em>, le prime risposte erano ostacoli di abitudine, non di prezzo: troppa fatica, un altro strumento da mantenere, non mi ricorderei di tornare. Uno strumento che aggiunge la richiesta di annotare ogni giorno non li risolve per il fatto di essere gratuito; li peggiora.",
  "p-26":
    "Lo schema si vede nella cronologia di git. Ogni volta che i numeri erano fiacchi, aggiungevo una funzione. Registrazione vocale. Riflessione multi-agente. Riepiloghi più intelligenti. Meccanismi di referral. Ognuna era difendibile presa da sola, e ognuna era un modo per non affrontare il tasso di base che il questionario aveva già tracciato: le persone che esprimevano il problema con più chiarezza stavano anche spiegando, nello stesso questionario, perché non si sarebbero presentate ogni giorno a risolverlo.",
  "figure-7": {
    alt: "Cronologia da dicembre 2025 a marzo 2026 che segna quando si sarebbe potuta prendere la decisione.",
    description:
      "Cronologia orizzontale da dicembre 2025 a marzo 2026, con un grafico a barre «Funzioni rilasciate a settimana» sopra l’asse e cinque indicatori numerati sotto. Indicatore 1 (W05, AVREI POTUTO DECIDERE, in corallo): segnale di retention leggibile per la prima volta, con l’onboarding della coorte A concluso e il calo della seconda settimana visibile. Indicatore 2 (W09, HO CONTINUATO A COSTRUIRE): registrazione vocale rilasciata. Indicatore 3 (W12, HO CONTINUATO A COSTRUIRE): riflessione multi-agente. Indicatore 4 (W14, HO CONTINUATO A COSTRUIRE): meccanismi di referral. Indicatore 5 (W17, HO DECISO DAVVERO): chiusura, marzo 2026. Una fascia a tratteggio corallo con la scritta «IL DIVARIO · 12 SETTIMANE» va dall’indicatore 1 all’indicatore 5. Sotto, tre riquadri di sintesi: Settimana 5 (il segnale era leggibile qui), 12 settimane (registrazione vocale, riflessione multi-agente, meccanismi di referral, ognuno difendibile preso da solo) e Settimana 17 (staccare la spina a un prodotto in cui credo ancora, perché il mercato non ci crede).",
  },
  "p-27":
    "Esiste una versione di questo prodotto che avrebbe funzionato. Probabilmente non include la registrazione vocale. Probabilmente include una conversazione che non ho avuto abbastanza: <em>«Pagheresti X $ oggi, prima che io costruisca una sola schermata?»</em> Quella conversazione non costa nulla e in poche settimane mi avrebbe detto ciò che ho impiegato quattro mesi e un esperimento sulle coorti a confermare.",
  "what-id-do-differently": "Cosa farei diversamente",
  "p-28":
    "Testare l’abitudine prima dello strumento. Una coorte di dieci persone, con chiamate settimanali di quindici minuti, a cui chiedere di annotare tre traguardi entro la fine della prima settimana con nient’altro che un’app di note. Se l’abitudine non si forma in dieci persone che hanno accettato una chiamata, non si formerà in diecimila che non l’accetteranno mai. È l’esperimento che non costa nulla, richiede due settimane e dice se vale la pena costruire il resto.",
  "p-29":
    "Vendere prima di costruire. Una landing page, un checkout Stripe, la promessa di un rimborso se non rilascio entro 60 giorni. Se pagano 30 persone, la domanda c’è. Se ne pagano 3, lo so prima di scrivere una riga di codice. Avevo tutta l’infrastruttura per fare questo test e l’ho fatto troppo tardi.",
  "p-30":
    "Un ICP più ristretto. Non «knowledge worker che ricevono una valutazione delle prestazioni». Quelli sono quasi tutti. Piuttosto qualcosa come «ingegneri senior in aziende con dossier di promozione formali, che si stanno preparando a un ciclo nei prossimi 90 giorni». L’urgenza è il filtro che separa l’antidolorifico dalla vitamina, e ho passato troppo tempo a reclutare utenti beta che avevano il problema in teoria, non il problema in quel trimestre.",
  "p-31":
    "L’importazione prima dell’abitudine. Annotare ogni giorno è la richiesta più grande che il prodotto fa, e quella che più di ogni altra uccide la conversione. Una versione che legge i segnali già presenti in Slack, email e calendario e precompila il dossier eliminerebbe la partenza a freddo. L’abitudine può arrivare dopo che il valore è evidente, non prima.",
  "p-32":
    "Un esperimento sulla disponibilità a pagare nel primo mese, non nel quarto. Quando si costruisce da soli, la cosa più difficile da togliersi dalla testa è il costo irrecuperabile di un prodotto che funziona. La domanda scomoda sul prezzo va fatta quando uccidere il prodotto costa ancora poco.",
  "p-33":
    "Un solo evento di attivazione da ottimizzare, non un funnel. Non «l’hanno usato nella prima settimana». Qualcosa di più preciso, come «sono entrati in un vero 1:1 con note generate da questo strumento». Tutto il resto è un indicatore indiretto.",
  "p-34":
    "Misurare prima con le persone, poi con gli strumenti. Chiamate di quindici minuti con i primi dieci o venti utenti dicono più in una settimana di quanto un sistema di email in sequenza dica in tre mesi. Lo stack di crescita prima o poi avrebbe fatto emergere quanto la domanda fosse debole; le chiamate l’avrebbero fatto emergere alla seconda settimana. La versione completa di questa lezione è in <a5>Growth engineering</a5>.",
  "what-id-still-do-the-same": "Cosa rifarei allo stesso modo",
  "p-35":
    "L’inquadramento del problema. La riformulazione in termini di memoria e ricordo regge ancora. I tre copioni video si leggono ancora come un ragionamento di prodotto lucido, e li userei per aprire qualsiasi futuro pitch nell’ambito dello sviluppo di carriera.",
  "p-36":
    "Rilasciare da solo con una disciplina da team. Speckit, il file della costituzione, i controlli prima del merge. Mi hanno tenuto fuori dalla classica trappola di chi costruisce da solo: uno scope creep senza fine travestito da progresso. I dettagli sono in <a6>La cultura come codice</a6>.",
  "p-37":
    "Una strategia di modelli a fasce, con la latenza come primo criterio di scelta. Haiku per la classificazione veloce, Sonnet per il ragionamento interattivo, nessun martello unico buono per ogni chiodo. La UX è rimasta scattante in trentotto funzioni (e, come effetto collaterale, la spesa mensile per l’IA è rimasta ragionevole, ma non è stata quella a scegliere il modello). I dettagli sono in <a7>Il mestiere dei prodotti di IA</a7>.",
  "p-38":
    "Puntare sulla chiusura. Tra le scelte che ho fatto, la decisione di fermarmi è quella di cui sono più sicuro. Staccare la spina a un prodotto in cui credo ancora, perché il mercato non ci crede, è la capacità che più vorrei che questo portfolio dimostrasse.",
  "what-im-taking-with-me": "Cosa mi porto via",
  "p-39":
    "Una codebase di cui assumerei l’autore. Una serie di decisioni di prodotto che so difendere nel dettaglio. Una lettura più nitida della distanza tra «problema interessante» e «prodotto sostenibile».",
  "p-40":
    "Per chi legge queste pagine pensando a un’assunzione: la cosa che vorrei far notare non è che olllo è stato rilasciato. È che si è fermato.",
} satisfies typeof En.theHonestPostMortem;
