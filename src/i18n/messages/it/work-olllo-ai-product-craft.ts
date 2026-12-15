import type * as En from "../en/work-olllo-ai-product-craft";

// The Italian text of the AI product craft study. A machine translation of the English file of
// the same name, labelled as such on the site.
export const aiProductCraft = {
  "ai-product-craft-when-the-user-is-in-the-moment":
    "Il mestiere dei prodotti di IA: quando l’utente è nel vivo del momento",
  "p-1":
    "Come i modelli sono stati abbinati ai compiti, gli agenti circoscritti ai risultati, e come la struttura ha battuto il prompting a ogni passo. Un giro nella configurazione dei modelli a quattro fasce, in una specifica multi-agente che ne ha sostituita una che non funzionava e in un sistema di eval che gira ogni notte.",
  opening: "Apertura",
  "p-2":
    "L’utente è nel vivo del momento. Sta scrivendo una frase su una riunione appena finita, sta dando un voto alla settimana che ha appena vissuto o sta chiedendo all’assistente di aiutarlo a preparare un 1:1 che inizia tra quindici minuti. Ogni chiamata all’IA doveva stare dentro quel momento.",
  "p-3":
    "Tre cose hanno scelto il modello che gestiva la chiamata: velocità, correttezza per quel compito e costo. Le prime due sono il motivo per cui questo caso di studio parte dai budget di latenza e dall’abbinamento tra fascia e compito. La terza è stata un fattore reale in ogni decisione, mai quello principale. Il costo è il motivo per cui il sistema non usa Opus per tutto; non è il motivo per cui è stato scelto un modello in particolare.",
  "p-4":
    "Con la fascia sbagliata l’utente sente l’attesa. Con il confine sbagliato tra gli agenti, assistente e utente parlano di cose diverse. Con l’ambito sbagliato, l’assistente parla di sé invece che dell’utente. Questo è il caso di studio su come ho scelto, a tre livelli di decisione: la fascia, l’agente e il confine tra ciò che decide il modello e ciò che fa il codice.",
  "the-constraint-that-picked-the-model": "Il vincolo che ha scelto il modello",
  "p-5":
    "La configurazione delle fasce di modelli sta in <code>packages/ai/lib/config/model-tiers.ts</code>. Quattro fasce, ciascuna con un modello principale, uno di riserva, un timeout, un numero di tentativi, una temperatura, un limite massimo di token e un limite di spesa.",
  "p-6":
    "A leggerla da sinistra a destra, l’intento di design è evidente. Ogni fascia è organizzata intorno a un budget di latenza (3, 5, 15, 30 secondi nelle quattro) perché è la prima cosa che l’utente sente. La temperatura sale man mano che il compito diventa più generativo. I limiti di token crescono con la lunghezza naturale del compito. Il costo cresce con la dimensione del modello e con il modello principale scelto; i limiti di spesa per richiesta servono a evitare che un ciclo fuori controllo mandi in rovina il sistema, non sono la leva che decide quale modello gira.",
  "p-7":
    "Il rilevamento dei dati personali (PII) gira nella fascia micro perché l’utente è a metà frase e il modello non può permettersi di pensare per due secondi. La chat di rifinitura sta in balanced perché l’assistente è in dialogo, l’utente legge le parole mentre arrivano e mezzo secondo al primo frammento è sufficiente. La conversazione di riflessione gira in advanced perché è l’uso più profondo e più generativo del sistema, e quando comincia l’utente ha già deciso di dedicarle quel momento.",
  "p-8":
    "Ogni fascia ha un modello di riserva di un altro fornitore. Ogni richiesta passa da Vercel AI Gateway, che è <code>enabled: true</code> ovunque, senza possibilità di escluderlo. Il gateway offre log unificati, monitoraggio dei costi per singola richiesta e rate limiting. È il livello di osservabilità che rende possibile tutto il resto di questo caso di studio. Se non si vede cosa sta facendo la propria IA, non la si può migliorare.",
  "figure-1": {
    alt: "Grafico delle quattro fasce di modelli, da micro ad advanced, rispetto a quanto una persona è disposta ad aspettare.",
    description:
      "In alto, una linea del tempo del budget di latenza va da 0s (il momento) a 30s (decisione presa), con tacche a 3s, 5s, 15s e 30s. Sotto, quattro fasce impilate. Fascia 01 micro (budget di 3s): Gemini 2.0 Flash Lite principale, Claude Haiku 3.5 di riserva, t=0,1, 512 token, budget di 0,005 $, 2× tentativi, si occupa del rilevamento dei dati personali mentre l’utente è a metà frase. Fascia 02 fast (5s): Claude Haiku 3.5 principale, Gemini Flash Lite di riserva, t=0,2, 1.024 token, 0,010 $, 3× tentativi, si occupa degli aiuti inline (etichettare, classificare, smistare). Fascia 03 balanced (15s): Claude Sonnet 4.5 principale, Gemini 2.0 Flash di riserva, t=0,5, 4.096 token, 0,100 $, 3× tentativi, si occupa della chat di rifinitura (dialogo in streaming). Fascia 04 advanced (30s): Claude Sonnet 4.5 principale, Claude Opus 4.5 di riserva, t=0,7, 8.192 token, 0,500 $, 3× tentativi, si occupa della conversazione di riflessione (la più profonda, la più generativa). In basso, tre colonne: Velocità (il budget di latenza guida), Correttezza (la temperatura sale man mano che il compito diventa più generativo; i limiti di token crescono con la lunghezza naturale), Costo (limiti di spesa per richiesta, perché un ciclo fuori controllo non mandi in rovina il sistema; mai la leva che sceglie il modello).",
  },
  "where-single-agent-got-stuck": "Dove l’agente singolo si è bloccato",
  "p-9":
    "Per la prima versione della riflessione settimanale ho costruito quello che costruisce ogni prodotto di IA: un singolo agente con un messaggio di sistema lungo e ben scritto, un elenco di temi da coprire e un limite rigido al numero totale di domande. Il prompt diceva all’agente come muoversi tra i temi, cosa doveva coprire ciascuno, quando riassumere, quando concludere. Non ha funzionato.",
  "p-10":
    "La diagnosi è in <code>specs/012-reflection-multi-agent/spec.md</code>. I dati di produzione raccolti lì:",
  "quote-1": [
    "Il tema Obiettivi ha ricevuto 14 domande (previste: 2)",
    "Il Benessere ha ricevuto 4 domande (previste: 2)",
    "Il Coinvolgimento ha ricevuto 3 domande (previste: 2)",
    "A volte l’agente dichiarava di aver finito quando alcuni temi erano ancora poco coperti",
  ],
  "p-11":
    "La causa di fondo, scritta con parole mie in quella stessa specifica, è l’intera lezione di questa sezione:",
  "quote-2": [
    "Un singolo LLM non può tenere traccia in modo affidabile dello stato di più temi e far rispettare limiti rigidi solo tramite prompt. L’agente «dimentica» i vincoli man mano che la conversazione procede.",
  ],
  "p-12":
    "I prompt sono desideri. Più la conversazione si allunga, più il desiderio sbiadisce. Una riflessione che avrebbe dovuto fare dodici domande su sei temi in tre minuti ne faceva ventuno, quattordici delle quali sugli obiettivi, e abbandonava gli utenti a metà strada.",
  "figure-2": {
    alt: "Grafico a barre di una riflessione: il tema Obiettivi ha preso 14 domande e tre temi nessuna.",
    description:
      "Numero di domande per tema in una singola riflessione: Obiettivi ha ricevuto 14 domande su 2 previste (LIMITE TRAVOLTO), Benessere ne ha ricevute 4 (SUPERATO), Coinvolgimento 3 (SUPERATO), Carriera, Performance e Traguardi 0 ciascuno (SALTATO). Sotto, tre riquadri di sintesi: PREVISTE 12 domande (2 per ciascuno dei sei temi), EFFETTIVE 21 domande (solo tre temi), LIMITE RIGIDO 15 in totale (l’agente lo ha ignorato). Causa di fondo dalla specifica 012: «Un singolo LLM non può tenere traccia in modo affidabile dello stato di più temi e far rispettare limiti rigidi solo tramite prompt. L’agente dimentica i vincoli man mano che la conversazione procede.»",
  },
  "p-13":
    "L’errore che vedo più spesso nel lavoro sui prodotti di IA è rispondere a questo tipo di fallimento con prompt migliori. Prompt più lunghi. Prompt più furbi. L’errore è anche mio; le prime iterazioni del prompt della riflessione sono ancora nella cronologia di git, ognuna più lunga della precedente, nel tentativo di codificare i vincoli con più enfasi. Oltre un certo punto nessuna ha spostato niente, perché il modello non è mai stato il posto giusto in cui codificare vincoli rigidi.",
  "the-orchestrator-specialist-pattern": "Il pattern orchestratore-specialisti",
  "p-14":
    "La soluzione era strutturale, non di prompt. La nuova architettura, rilasciata come funzione 012, sostituisce l’agente monolitico con tre livelli:",
  "list-1": [
    "Un agente di orchestrazione che controlla il flusso e fa rispettare i limiti con controlli di stato rigidi nel codice, non nei prompt",
    "Agenti dedicati ai temi (Coinvolgimento, Benessere, Carriera, Performance, Traguardi), ciascuno concentrato su un solo ambito per 2–4 domande",
    "Un’euristica sulla lunghezza delle risposte che decide se continuare o passare oltre: continuare se la risposta dell’utente è sotto le 20 parole, altrimenti passare oltre dopo 2 domande",
  ],
  "p-15":
    "Il compito dell’orchestratore è la parte che il modello non sapeva fare in modo affidabile: tenere traccia dello stato. Coinvolgimento ha raggiunto il suo minimo? Qualche tema ha superato il suo massimo? Il totale delle domande si avvicina al limite di 15? Ora sono controlli nel programma, non richieste in un prompt. L’orchestratore passa la conversazione all’agente del tema successivo quando i suoi controlli dicono che è il momento.",
  "p-16":
    "Ogni agente di tema è quello che un engineering manager chiamerebbe un esperto: circoscritto a un risultato preciso, bravo a raggiungerlo, cieco a tutto il resto. Coinvolgimento non sa nulla di Carriera. Carriera non sa nulla di Benessere. L’orchestratore è l’unico pezzo che conosce l’insieme. È questa separazione che ha fatto avanzare la conversazione.",
  "figure-3": {
    alt: "Diagramma di un agente di orchestrazione che smista le domande a un agente specialista per ogni tema.",
    description:
      "In alto: un blocco Agente di orchestrazione intitolato «Macchina a stati, non un prompt», con quattro controlli di stato: se il minimo è raggiunto per il tema corrente, se il massimo è superato per un tema qualsiasi, se il totale si avvicina al limite di 15 domande, se la risposta dell’utente è > 20 parole. L’orchestratore passa la conversazione agli agenti di tema e riceve i segnali di completamento. Sotto, cinque agenti di tema in fila: Coinvolgimento (team e azienda, min 2 / max 4), Benessere (i sentimenti vivono qui, min 2 / max 4, AMBITO SENTIMENTI), Carriera (progressi sugli obiettivi, min 2 / max 4), Performance (risultati, min 2 / max 4), Traguardi (cosa è stato rilasciato, min 2 / max 4). In fondo, due riquadri mettono a confronto gli approcci: V0 monolite (un agente, un prompt lungo, un limite rigido a parole: stato, ambito e flusso tutti codificati come desideri che il modello dimentica) e V1 orchestratore-specialisti (ogni agente è esperto di un tema e cieco al resto; l’orchestratore è l’unico pezzo che conosce l’insieme).",
  },
  "p-17":
    "Lo stesso pattern è ricomparso nella definizione degli obiettivi, nella rifinitura dei traguardi, ovunque la tentazione iniziale fosse «un unico grande prompt che fa tutto».",
  "what-the-model-wanted-to-talk-about": "Di cosa voleva parlare il modello",
  "p-18":
    "La cosa più utile che ho imparato sul mestiere dei prodotti di IA è che il modello ha delle inclinazioni che i prompt da soli non riescono a sopprimere.",
  "p-19":
    "Nella riflessione con un solo agente, anche con prompt espliciti che gli dicevano di dedicare la maggior parte delle domande al lavoro e all’impatto reali dell’utente, la conversazione continuava a scivolare verso i sentimenti. <em>Come ti senti riguardo alla tua settimana? Come ti ha fatto sentire quella riunione? Che cosa provi al riguardo?</em> Non era quello che gli utenti volevano, non era quello che il prompt chiedeva, e il sistema continuava a farlo lo stesso.",
  "p-20": "Dire al modello di smettere non ha funzionato. Ci ho provato. Più volte.",
  "p-21":
    "La soluzione non era un prompt più affilato. La soluzione era l’ambito. L’agente Benessere parla di sentimenti; è il suo compito. Agli altri quattro agenti non è permesso. Performance chiede dei risultati. Carriera chiede dei progressi verso gli obiettivi dichiarati. Coinvolgimento chiede del legame con il team e l’azienda. Traguardi chiede che cosa è stato rilasciato. Nessuno di loro ha il permesso di chiedere «che cosa provi al riguardo», perché quella domanda vive nell’ambito di un altro agente, e l’orchestratore passa la conversazione quando è il momento.",
  "p-22":
    "La lezione generale: quando il modello vuole fare qualcosa che il prodotto non vuole, bisogna dare al comportamento indesiderato un ambito suo e metterci un controllo. Dire al modello «non fare X» è un desiderio. Costruire il sistema in modo che X sia strutturalmente impossibile fuori dall’agente che gestisce X è legge.",
  "figure-4": {
    alt: "Confronto tra chiedere a un agente di trattenersi e togliergli le domande che non deve fare.",
    description:
      "Due approcci affiancati. Approccio A · Dire: un agente, a cui il prompt chiede di smettere, con quattro istruzioni barrate («non chiedere dei sentimenti», «concentrati su lavoro e impatto», «niente “come ti senti”», «resta sui risultati, non sulle emozioni»); risultato: «Che cosa provi al riguardo?» chiesto comunque, in ogni tema. Approccio B · Circoscrivere: cinque agenti, solo Benessere si occupa dei sentimenti (Come ti ha fatto sentire?), gli altri chiedono di team, obiettivi, risultati, cosa è stato rilasciato; risultato: sentimenti solo quando è di scena Benessere, strutturalmente impossibili altrove. Sotto, il riquadro con la lezione: DESIDERIO, dire al modello «non fare X» → LEGGE, costruire il sistema in modo che X sia impossibile fuori dall’agente che gestisce X.",
  },
  "the-reliability-layer": "Il livello dell’affidabilità",
  "p-23":
    "Il sistema di eval sta in <code>.github/workflows/ai-eval.yml</code>. Gira ogni notte alle 2 UTC e su ogni PR che tocca <code>packages/ai/**</code>, i servizi di IA nel pacchetto del database o il workflow di eval stesso. Usa un golden set versionato, esegue le eval con <code>pnpm --filter @repo/ai test:evals</code> e cerca nell’output, con un grep, la stringa letterale <code>REGRESSION DETECTED</code>. Qualsiasi regressione fa fallire il workflow e pubblica un commento sulla PR. Se fallisce l’esecuzione notturna, ricevo un avviso su Slack.",
  "p-24":
    "Regressioni specifiche intercettate dal sistema, in tre mesi di attività: nessuna. Su questo vale la pena essere onesti.",
  "p-25":
    "Non so dire se è perché le mie modifiche ai prompt non sono mai state abbastanza sbagliate da farne scattare una, perché il golden set non è abbastanza ampio da cogliere la deriva sottile che sarebbe emersa su larga scala, o perché la disciplina di avere quel sistema ha influenzato fin dall’inizio il mio modo di pensare alle modifiche dei prompt. Tutte e tre le spiegazioni sono plausibili.",
  "p-26":
    "Quello che il sistema ha fatto è stato lasciarmi rilasciare le modifiche ai prompt con più sicurezza, perché tra me e la produzione c’era un controllo eseguibile. Valeva la pena costruire quella sicurezza anche se non è mai stato segnalato nulla. Con una scala sufficiente, una regressione arriverà. Quando succederà, avere un sistema di eval già in funzione invece di doverlo costruire sarà la differenza tra una correzione da cinque minuti e una da tre settimane.",
  "p-27":
    "Gli altri pezzi dell’affidabilità sono più piccoli, ma vale la pena elencarli. Vercel AI Gateway davanti a ogni richiesta, per avere log unificati, osservabilità e un unico passaggio obbligato per il rate limiting. Upstash Redis per il rate limiting a livello di richiesta, oltre a ciò che gestisce il gateway. Policy di retry dichiarate per fascia, da due a tre tentativi secondo la fascia. Timeout di streaming che distinguono tra durata totale della richiesta, tempo al primo frammento e blocchi tra un frammento e l’altro. Niente di tutto questo è nuovo; è tutta l’infrastruttura noiosa che trasforma una demo in un prodotto.",
  "figure-5": {
    alt: "Diagramma del sistema di eval notturno, dai due eventi che lo avviano ai suoi risultati.",
    description:
      "Due trigger alimentano il sistema di eval: un cron alle 2:00 UTC ogni notte (programmato, branch main) e un trigger su pull request (al push, filtro dei percorsi su packages/ai/** e ai-eval.yml). Entrambi avviano il runner, pnpm --filter @repo/ai test:evals (versionato), che esegue un controllo di regressione sul golden set in tre passi: (1) gli input sono prompt congelati e forme attese, (2) l’esecuzione fa chiamate reali al modello e registra i log del gateway, (3) il confronto cerca con un grep nello stdout «REGRESSION DETECTED»; il runner esce con codice 1 a ogni corrispondenza. Due riquadri di risultato: SUPERATO · il 99% delle esecuzioni è silenzio (workflow verde, nessun commento, nessun avviso; si rilascia con sicurezza, con un controllo eseguibile prima della produzione); REGRESSION DETECTED attiva due canali (commento automatico sulla PR, avviso Slack con @here). Nota in fondo: 0 regressioni intercettate in tre mesi: o le modifiche non erano abbastanza sbagliate, o il golden set non è abbastanza ampio, o la disciplina di avere quel sistema ha influenzato il modo in cui facevo le modifiche. Tutte e tre le spiegazioni sono plausibili.",
  },
  "what-id-take-into-another-product": "Cosa porterei in un altro prodotto",
  "p-28":
    "L’astrazione delle fasce. Scegliere un modello per ogni compito è l’unità di decisione sbagliata; scegliere una fascia e assegnarle i compiti è quella giusta. La fascia racchiude il budget di latenza, la filosofia sulla temperatura, la policy di retry e i limiti di sicurezza in un solo oggetto che il codice a valle richiama per nome. Nuova funzione di IA, nuova assegnazione di fascia, zero nuove decisioni su timeout o modelli di riserva.",
  "p-29":
    "La divisione orchestratore-specialisti per qualsiasi conversazione che debba attraversare fasi strutturate. Riflessione, definizione degli obiettivi, preparazione alle valutazioni, tutto ciò che ha delle fasi. Il modello non è bravo a gestire lo stato su contesti lunghi. Il codice sì. Ognuno dovrebbe fare ciò che sa fare bene.",
  "p-30":
    "Il sistema di eval come requisito non negoziabile. Costruire funzioni di IA senza un sistema di eval significa rilasciare un prodotto di cui non si può misurare la qualità. Anche un piccolo golden set con il rilevamento delle regressioni sulle PR basta per cominciare; la disciplina di eseguirlo fa crescere il set nel tempo.",
  "p-31":
    "L’osservabilità noiosa. AI Gateway, log delle richieste, monitoraggio dei costi, rate limiting. In un portfolio niente di tutto questo sembra far parte del mestiere dei prodotti di IA. Ma è tutto questo che fa comportare il prodotto di IA come un prodotto e non come una demo.",
  "the-meta-point": "Il punto di fondo",
  "p-32":
    "Il lavoro sui prodotti di IA ha tre livelli che vengono confusi. C’è il livello del modello, dove si sceglie quale modello, che temperatura, che budget. C’è il livello dell’orchestrazione, dove si sceglie cosa decide il modello e cosa decide il codice. C’è il livello dell’ambito, dove si sceglie di cosa può parlare ogni agente.",
  "p-33":
    "L’errore che ho fatto all’inizio, e che vedo spesso altrove, è gestire tutti e tre con i prompt. Prompt migliori, prompt più lunghi, prompt più furbi. Oltre un certo punto niente di tutto questo funziona, perché il modello non è mai stato il posto giusto in cui codificare vincoli rigidi, definire macchine a stati o circoscrivere domini.",
  "p-34":
    "La giusta divisione del lavoro: il modello decide il linguaggio, il codice decide il flusso, l’ambito decide il dominio. Una volta separati questi tre livelli, le inclinazioni del modello smettono di essere problemi e diventano caratteristiche intorno a cui progettare.",
  "figure-6": {
    alt: "Diagramma che divide l’affidabilità dell’IA in tre livelli, ciascuno con il proprio strumento.",
    description:
      "Un’intestazione contrappone L’ERRORE (gestire tutti e tre con i prompt: migliori, più lunghi, più furbi) a LA GIUSTA DIVISIONE (tre livelli, tre posti, tre strumenti diversi). Sotto, tre livelli impilati. Livello 01, livello del modello (decide il Linguaggio): quale modello? che temperatura? che budget? Sbagliato: scegliere a istinto, cambiare quando arrivano lamentele sulla latenza. Giusto: la fascia definisce budget + temperatura + tentativi; il compito entra in una fascia in base alla latenza. Livello 02, livello dell’orchestrazione (decide il Flusso): cosa decide il modello e cosa il codice? Sbagliato: codificare il flusso in un prompt lungo e sperare che l’agente se lo ricordi. Giusto: controlli di stato nel codice, passaggi di consegne tra agenti specializzati. Livello 03, livello dell’ambito (decide il Dominio): di cosa può parlare ogni agente? Sbagliato: dire al modello cosa non fare, più e più volte. Giusto: rendere il comportamento indesiderato strutturalmente impossibile fuori dal suo ambito. Sotto, una fascia di sintesi: il MODELLO decide il Linguaggio · il CODICE decide il Flusso · l’AMBITO decide il Dominio.",
  },
} satisfies typeof En.aiProductCraft;
