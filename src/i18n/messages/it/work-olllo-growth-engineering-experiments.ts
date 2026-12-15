import type * as En from "../en/work-olllo-growth-engineering-experiments";

// The Italian text of the growth engineering study. A machine translation of the English file of
// the same name, labelled as such on the site.
export const growthEngineeringExperiments = {
  "growth-infrastructure-cannot-manufacture-habit":
    "L’infrastruttura di crescita non può fabbricare un’abitudine",
  "p-1":
    "Un caso di studio su ciò che ho imparato provandoci. Quattro mesi di growth engineering tra lista d’attesa, questionari, sequenze di email, consensi e accessi gratuiti per sempre. Cosa avrebbe dovuto fare ogni pezzo, cosa ha fatto davvero e la lezione che porterei nel prossimo prodotto.",
  opening: "Apertura",
  "p-2":
    "Questo è il gemello del post-mortem. <a1>Il post-mortem</a1> racconta la storia del comportamento: le persone hanno riconosciuto il problema, hanno detto che era reale e, anche tolta la barriera del prezzo, non si sono presentate con costanza. Questo caso di studio è la parte in cui ho provato a rimediare con l’infrastruttura, e ho scoperto che la leva non è l’infrastruttura.",
  "p-3":
    "La tesi in una frase è questa: l’infrastruttura di crescita non può fabbricare un’abitudine. Se l’abitudine c’è, l’infrastruttura la amplifica. Se l’abitudine è debole, l’infrastruttura ne misura la debolezza con grande precisione. Dentro questo quadro, gli esperimenti sul prezzo sono il fallimento visibile. Il comportamento è quello più profondo.",
  "p-4": "Ho costruito molta infrastruttura.",
  "the-shape-of-the-growth-stack": "La forma dello stack di crescita",
  "p-5": "Cinque livelli, ciascuno con un compito.",
  "list-1": [
    "<strong>Cima del funnel</strong>: una lista d’attesa sul sito di marketing, alimentata da post su LinkedIn, con un breve questionario per qualificare l’interesse. Utenti ammessi a ondate.",
    "<strong>Attivazione</strong>: email in sequenza con consigli, promemoria di onboarding e incoraggiamenti sui progressi, inviati per far tornare le persone il secondo, il terzo e il settimo giorno.",
    "<strong>Viralità</strong>: codici referral con estensioni per entrambe le parti, predisposti nel percorso di fatturazione ma mai distribuiti agli utenti.",
    "<strong>Benevolenza</strong>: accessi gratuiti per sempre ai primi utenti rimasti attivi nonostante le imperfezioni. La gratitudine tradotta in un diritto di accesso.",
    "<strong>Conformità</strong>: un sistema di consenso per le email di marketing, con disiscrizione tramite token e preferenze per argomento, attivo prima che partisse qualsiasi email di marketing.",
  ],
  "p-6":
    "Sotto a tutto: una pipeline di email transazionali (coda → cron → consegna → telemetria) condivisa dai quattro livelli visibili agli utenti, con i limiti di piattaforma descritti in <a2>Architettura in solitaria</a2>.",
  "p-7":
    "È più macchina della crescita di quanta ne abbia la maggior parte dei prodotti prima del lancio. La forma è voluta in alcuni punti, prematura in altri. Questo caso di studio distingue gli uni dagli altri.",
  "what-each-piece-was-actually-for": "A cosa serviva davvero ogni pezzo",
  "p-8":
    "La versione onesta del perché ho costruito ogni livello. Niente di tutto questo era generico «growth hacking». Ogni pezzo aveva una ragione vera, che al momento aveva senso.",
  "waitlist-survey": "Lista d’attesa + questionario",
  "p-9":
    "Due compiti insieme: far arrivare il nome <em>olllo</em> alle persone con il marketing su LinkedIn e controllare il ritmo con cui entravano nella beta. Volevo ammettere gli utenti a ondate perché, se c’era un problema (un bug, una funzione debole, un’imperfezione nell’onboarding), preferivo incontrarlo con venti utenti che con duecento. La lista d’attesa era un meccanismo di sicurezza tanto quanto uno strumento di marketing.",
  "p-10":
    "Il questionario della lista d’attesa ha sostituito una versione precedente su Typeform. Portarlo dentro l’app significava che le risposte finivano nello stesso database degli altri dati utente, così potevo mettere in relazione «cosa una persona ha detto nel questionario» con «cosa ha fatto davvero una volta ammessa».",
  "free-forever-grants": "Accessi gratuiti per sempre",
  "p-11":
    "Non un esperimento sul prezzo. Un ringraziamento ai primi utenti che avevano dato feedback, aiutato a far emergere problemi tecnici sconosciuti e continuato a partecipare nonostante le imperfezioni. Il sistema degli accessi gratuiti era gratitudine deliberata, codificata come un diritto che sarebbe rimasto valido anche dopo la chiusura del prodotto.",
  "drip-tips-onboarding-reminders": "Consigli in sequenza + promemoria di onboarding",
  "p-12":
    "Celebrare e proseguire. Ogni consiglio partiva dai progressi fatti dall’utente, con un motivo per tornare e un promemoria del perché il passo successivo contasse. Niente re-engagement aggressivo, niente urgenza costruita a tavolino. Qualcosa di più vicino a ciò che avrei scritto a mano se avessi mandato un’email a ogni singolo utente della beta.",
  "marketing-email-consent": "Consenso alle email di marketing",
  "p-13":
    "Conformità dal primo giorno. Link di disiscrizione con token firmati JWT, preferenze per argomento, un registro verificabile degli eventi di consenso. L’ho costruito prima che partisse qualsiasi email di marketing, perché non volevo mai trovarmi ad aggiungere la conformità a posteriori, con una campagna già partita.",
  "what-the-data-actually-showed": "Cosa mostravano davvero i dati",
  "p-14": "L’infrastruttura funzionava. Le metriche no.",
  "p-15":
    "La cima del funnel si è riempita come succede di solito alle liste d’attesa alimentate da LinkedIn, alla spicciolata:",
  "table-1": {
    caption: "Cosa mostravano davvero i dati: cima del funnel",
    header: ["Cima del funnel", "Numero"],
    rows: [
      ["Iscrizioni alla lista d’attesa", "30"],
      ["Questionari completati", "14"],
    ],
  },
  "p-16":
    "Ho diviso le trenta persone in lista d’attesa in due coorti di ammissione, per capire qualcosa sulla barriera del prezzo. Dieci hanno ricevuto un account senza alcun passaggio di pagamento. A venti è stato proposto un abbonamento Stripe che richiedeva subito una carta di credito, in cambio del piano beta: una prova gratuita di 60 giorni, poi 48 $ l’anno (50% di sconto sul prezzo pieno di 96 $ l’anno), con altri due mesi gratis sul piano annuale.",
  "table-2": {
    caption: "Cosa mostravano davvero i dati: attivazione",
    header: ["Attivazione", "Coorte A, senza pagamento (n=10)", "Coorte B, barriera Stripe (n=20)"],
    rows: [
      ["Account creato", "9", "2"],
      ["Onboarding completato", "5", "0"],
      ["Attivi a 1 mese (4+ registrazioni settimanali)", "3", "0"],
      ["Conversione a pagamento", "n.a.", "0"],
    ],
  },
  "p-17": "Qui due letture si sovrappongono.",
  "p-18":
    "La barriera della carta di credito era un muro netto. Diciotto utenti su venti non hanno mai finito di configurare l’account, e i due che l’hanno finito si sono fermati all’onboarding. L’offerta era generosa (prova gratuita di 60 giorni, 48 $ l’anno con il 50% di sconto sul prezzo pieno, altri due mesi gratis con il piano annuale), e non ha fatto alcuna differenza. Chiedere una carta di credito prima che l’utente abbia fatto qualcosa nel prodotto significa chiedergli di impegnarsi prima di avere un motivo per farlo.",
  "figure-1": {
    alt: "Funnel della coorte B, 20 persone a cui è stata chiesta una carta: 2 hanno creato un account, nessuna l’ha configurato.",
    description:
      "Funnel della coorte B: 20 persone invitate dalla lista d’attesa, con un abbonamento Stripe che richiedeva subito una carta di credito in cambio del piano beta (48 $ l’anno con il 50% di sconto sul prezzo pieno, prova gratuita di 60 giorni, altri due mesi gratis con il piano annuale). 2 su 20 hanno creato un account, 18 hanno abbandonato davanti al muro della carta. 0 hanno completato l’onboarding. 0 attivi a un mese.",
  },
  "p-19":
    "La coorte gratuita ha fatto emergere il segnale più profondo. Anche senza l’attrito del pagamento, il funnel si restringeva: metà si è persa all’onboarding, sette su dieci avevano smesso di annotare entro la settimana quattro. L’abitudine di annotare ogni giorno non si è formata nella maggior parte della coorte che esprimeva il problema con più chiarezza. È lo stesso schema con cui convivono le app per il fitness e per dimagrire: persone che nominano correttamente l’obiettivo e non si presentano con costanza a fare il lavoro. È il segnale su cui poggia <a3>il post-mortem</a3>.",
  "figure-2": {
    alt: "Funnel della coorte A, 10 persone invitate gratis: 9 account, 5 configurati, 3 attive dopo un mese.",
    description:
      "Funnel della coorte A: 10 persone invitate dalla lista d’attesa senza richiesta di carta. 9 su 10 hanno creato un account, 5 su 10 hanno completato l’onboarding, 3 su 10 erano attive a un mese, con quattro settimane di registrazioni ripetute.",
    caption:
      "Coorte A. Anche senza l’attrito del pagamento, il funnel si restringeva: 9 su 10 hanno creato un account, 5 su 10 hanno completato l’onboarding, 3 su 10 annotavano ancora ogni settimana alla settimana quattro. Persino gratis, l’abitudine non si è formata nella maggior parte della coorte che nominava il problema con più chiarezza.",
  },
  "p-20":
    "Livello per livello, lo stesso schema compare ovunque il grosso del lavoro toccasse all’infrastruttura:",
  "figure-3": {
    alt: "Tabella dei livelli di crescita: a cosa serviva ciascuno e cosa ha fatto.",
    description:
      "Una tabella riassuntiva, livello per livello. Lista d’attesa: le iscrizioni sono arrivate, si sono messe in coda e sono state ammesse a ondate, ma tra le persone ammesse quasi nessuna è diventata un utente pagante. Questionario: le risposte sono finite nello stesso database dei dati utente, ma «cosa hanno detto» raramente prevedeva «cosa hanno fatto». Consigli in sequenza: tassi di apertura nella norma, qualche clic, ma le aperture non si sono trasformate in visite di ritorno. Referral: codici generati, estensioni accreditate a entrambe le parti, ma pochi codici sono stati inviati e ancora meno riscattati. Accessi gratuiti: diritti per sempre emessi e conservati, ma chi li ha ricevuti non ha portato altre persone.",
    caption:
      "Ogni livello ha funzionato. E ogni livello ha mancato il risultato per cui era stato costruito.",
  },
  "p-21":
    "Gli strumenti di misura fanno emergere la conclusione con chiarezza, che è ciò che dei buoni strumenti devono fare. Lo stack di crescita ha fatto il suo lavoro. Il suo lavoro era misurare, e la misura non era quella che volevo.",
  "the-order-of-operations-was-wrong": "L’ordine delle operazioni era sbagliato",
  "p-22":
    "La cronologia dei rilasci è la parte di questo caso di studio che cambierei se dovessi rifarlo.",
  "p-23": "Le funzioni sono uscite più o meno in quest’ordine, nella seconda metà del progetto:",
  "list-2": [
    "Fine gennaio: referral predisposti nella funzione di fatturazione Stripe (mai resi operativi)",
    "Fine gennaio: sistema di consenso per le email di marketing",
    "Inizio febbraio: sistema di consigli in sequenza + email di promemoria per l’onboarding",
    "Fine marzo: migrazione degli accessi gratuiti per sempre",
    "Fine marzo: questionario della lista d’attesa dentro l’app, al posto della versione precedente su Typeform",
  ],
  "p-24":
    "Se si confronta quell’elenco con ciò che ogni pezzo dovrebbe fare, l’inversione salta agli occhi. Ho costruito presto la predisposizione per la viralità (referral) e la conformità (consensi), poi l’attivazione (sequenze, promemoria), e ho rilasciato il questionario della lista d’attesa verso la fine: il pezzo che sarebbe dovuto arrivare per primo, per dirmi se costruire il resto, è arrivato per ultimo.",
  "p-25":
    "L’ordine in cui ho rilasciato riflette ciò che era facile costruire in ogni momento, non ciò che avrebbe validato la domanda più in fretta. I referral erano un’estensione naturale del lavoro sulla fatturazione Stripe, quindi sono arrivati insieme alla fatturazione. La conformità era un progetto pulito e autonomo. Le sequenze richiedevano contenuti e un’infrastruttura di pianificazione degli invii, più lunga da mettere in piedi. Il questionario della lista d’attesa è arrivato tardi perché la versione su Typeform andava abbastanza bene da far rimandare la migrazione.",
  "p-26":
    "Un ordine più disciplinato sarebbe partito dall’attivazione. Se i nuovi utenti non tornavano il secondo giorno, nessuno degli altri livelli sarebbe servito.",
  "figure-4": {
    alt: "Due cronologie: l’ordine in cui il lavoro di crescita è stato rilasciato e quello in cui avrebbe dovuto esserlo.",
    description:
      "Due cronologie sovrapposte. «Cosa ho rilasciato»: Fine gen viralità (referral, integrati in Stripe), Fine gen conformità (consenso marketing, disiscrizione JWT), Inizio feb attivazione (consigli in sequenza + promemoria di onboarding), Fine mar benevolenza (gratuito per sempre per i primi utenti), Fine mar funnel (il questionario della lista d’attesa sostituisce Typeform). «Cosa rilascerei la prossima volta»: Settimana 1 attivazione (sequenze + promemoria), Settimana 2 cima del funnel (lista d’attesa + questionario), Settimana 4 conformità (prima di qualsiasi invio), Settimana 6 viralità (dopo che la curva cambia pendenza), Settimana 8 benevolenza (per i primi utenti).",
    caption:
      "Cosa è stato rilasciato e cosa rilascerei la prossima volta. Nel prossimo ordine l’attivazione viene per prima; la viralità si guadagna il posto solo dopo che la curva ha cambiato pendenza senza aiuti.",
  },
  "what-i-would-do-differently": "Cosa farei diversamente",
  "p-27":
    "La prossima volta che costruirò un prodotto come questo non investirei in infrastruttura per la scala prima di aver verificato in prima persona che il prodotto risponde ai bisogni degli utenti e che il primo pubblico genera un passaparola spontaneo, senza il mio aiuto.",
  "p-28": "In concreto, significa:",
  "list-3": [
    "Accompagnare a mano nel prodotto i primi dieci o venti utenti, osservandoli da vicino uno a uno, prima di costruire qualsiasi sistema di email in sequenza",
    "Far crescere l’adozione settimana dopo settimana con quell’attenzione diretta, finché la curva non cambia pendenza senza che io la tocchi",
    "Solo allora investire nella macchina per la scala (sequenze di email, liste d’attesa, questionari e, dopo che la curva ha cambiato pendenza, viralità) che mi permetterebbe di fare un passo indietro",
  ],
  "p-29":
    "L’infrastruttura di crescita è un moltiplicatore. Applicata a una domanda pari a zero produce crescita zero; applicata a un segnale reale, frutta nel tempo. L’errore che ho fatto è stato mettere mano al moltiplicatore prima che il segnale ci fosse.",
  "p-30":
    "La versione più pulita di questa lezione, quella che direi a un altro fondatore che me la chiedesse: <strong>misurare prima con le persone, poi con gli strumenti.</strong> Chiamate di quindici minuti con la prima coorte dicono più in una settimana di quanto un sistema di email in sequenza dica in tre mesi. Gli strumenti hanno il loro posto, ma non prima delle chiamate.",
  "what-i-would-defend": "Cosa difenderei",
  "p-31": "L’istinto di partire dalla conformità.",
  "p-32":
    "La maggior parte dei prodotti costruisce il sistema di marketing, lancia una campagna e poi ci attacca sopra la gestione dei consensi, quando qualcuno si accorge dell’obbligo legale o quando un utente si lamenta. Io ho costruito il sistema dei consensi prima di quello delle campagne, con la disiscrizione tramite token e le preferenze per argomento attive fin dalla prima email di marketing che ho inviato. Il registro degli eventi di consenso mi permetteva di dimostrare, per qualsiasi iscritto, quando aveva dato il consenso e per cosa.",
  "p-33":
    "Quel lavoro era invisibile agli utenti (esattamente come deve essere il lavoro di conformità) e mi avrebbe risparmiato un problema serio se olllo fosse mai cresciuto fino a ricevere richieste di accesso ai dati da parte degli interessati. Inoltre farlo all’inizio costava poco, e aggiungerlo a posteriori sarebbe costato caro. L’istinto di costruire la conformità prima che serva è uno di quelli che porterei in ogni prodotto futuro.",
  "figure-5": {
    alt: "Tre componenti per consenso e conformità attivi dal primo giorno.",
    description:
      "Tre componenti, attivi dal primo giorno. Link di disiscrizione firmati JWT, che portano nell’URL un token per destinatario e per argomento: un clic, una revoca verificabile, nessun login né ID in chiaro. Marketing Preference tratta gli argomenti come elementi di primo livello, così un utente può accettare i consigli sul prodotto ed escludere le newsletter nella stessa riga. Marketing Consent Event registra ogni modifica come evento immutabile, in sola aggiunta, con data, ora e autore.",
    caption:
      "I tre mattoni della conformità già attivi prima dell’invio della prima email di marketing. Costruirli il primo giorno costava poco, aggiungerli dopo sarebbe costato caro.",
  },
  "the-honest-takeaway": "La conclusione onesta",
  "p-34":
    "L’infrastruttura di crescita misura e amplifica. Non genera l’abitudine che ci sta sotto. Quando si costruisce da soli, la tentazione è scambiare l’atto di costruire la macchina della crescita con l’atto di crescere, perché la macchina è concreta e visibile mentre l’abitudine che ci sta sotto è astratta e scomoda.",
  "figure-6": {
    alt: "Due equazioni: la crescita è segnale per infrastruttura, e un segnale pari a zero dà zero.",
    description:
      "Due equazioni affiancate. A sinistra, «cosa avevo»: segnale (nullo, 0) × infrastruttura (5) = crescita (nulla, 0), con la scritta «domanda debole × cinque livelli di infrastruttura = segnale debole, misurato con precisione.» A destra, «a cosa serve l’infrastruttura»: segnale (4) × infrastruttura (5) = crescita (20), con la scritta «domanda reale × gli stessi cinque livelli = crescita che si accumula. Le sequenze di email fanno tornare le persone. I referral ne raggiungono di nuove. La benevolenza le trattiene.» Sotto: «Misurare prima con le persone, poi con gli strumenti.»",
    caption:
      "Crescita = segnale × infrastruttura. Moltiplicando cinque livelli per zero si ottiene sempre zero, misurato con precisione.",
  },
  "p-35":
    "Quella tentazione l’ho sentita. Ogni email in sequenza che rilasciavo sembrava un progresso. Ogni meccanica di referral sembrava trazione. Ogni risposta al questionario sembrava un segnale. Niente di tutto questo era sbagliato, e niente di tutto questo era il collo di bottiglia.",
  "p-36":
    "Il collo di bottiglia era a monte. Il post-mortem racconta cosa c’era a monte e cosa mi ha insegnato. Questo caso di studio riguarda gli strumenti di misura che hanno portato a quella conclusione. Senza lo stack di crescita ci avrei messo più tempo a leggere con esattezza il segnale della domanda. Con lo stack di crescita la lettura era inequivocabile, e la decisione di fermarmi è stata più facile.",
  "p-37": "Ha un suo valore. Solo che non è quello per cui avevo costruito lo stack.",
} satisfies typeof En.growthEngineeringExperiments;
