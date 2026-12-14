import type * as En from "../en/work-olllo-culture-as-code";

// The Italian text of the culture as code study. A machine translation of the English file of
// the same name, labelled as such on the site.
export const cultureAsCode = {
  "culture-as-code-speckit-and-enforcement":
    "La cultura come codice: Speckit e applicazione delle regole",
  "p-1":
    "Come ho costruito i guardrail che servirebbero a un team di dieci, per un team di uno, e perché si è rivelata la decisione che ha dato più trazione in quattro mesi di rilasci in solitaria.",
  "figure-1": {
    alt: "Diagramma in due pannelli: le regole dichiarate e i controlli che le fanno rispettare.",
    description:
      "Diagramma in due pannelli. Pannello superiore, etichettato .specify/memory/constitution.md (v1.7.0): «La costituzione: sette principi non negoziabili», una griglia di sette schede numerate da 01 a 07: Strategia di test (1.0.0), Internazionalizzazione (1.1.0), Organizzazione dei componenti (1.2.0), Pianificazione dei test (1.3.0), Migrazioni del database (1.4.0), Portabilità e cancellazione dei dati (1.5.0, con accento corallo), Manutenzione del changelog (1.6.0). Pannello inferiore, etichettato speckit · flusso a sei fasi: «Il flusso di lavoro: sei fasi, in ordine», una griglia 2×3 di schede: specify (funzione → spec.md), clarify (3–5 domande → spec.md), plan (→ plan.md), tasks (→ tasks.md), analyze (verifica di coerenza), implement (→ codice · test in locale).",
  },
  opening: "Apertura",
  "p-2":
    "Il manuale delle startup è più vecchio del software. All’inizio, muoversi in fretta. Rilasciare alla buona. Sistemare dopo. L’IA non ha cambiato quel consiglio; ciò che ha cambiato è che il lavoro fatto alla buona non è più il prezzo della velocità.",
  "p-3":
    "Oggi si può rilasciare la codebase di cui un architetto di sistemi senior andrebbe fiero più o meno nel tempo che prima serviva per l’MVP tenuto insieme con il nastro adesivo. Il problema è che l’IA non dà la disciplina per farlo. Toglie solo la scusa per non farlo. Bisogna comunque sapere che aspetto ha un lavoro eccellente, e bisogna rifiutarsi di saltare le parti che ancora non si vedono.",
  "p-4":
    "Questo è il caso di studio su come si presenta quel rifiuto nella pratica. Quattro mesi di rilasci in solitaria, 38 funzioni numerate, una costituzione cresciuta come cresce ogni regolamento onesto: ogni principio aggiunto il giorno dopo aver imparato perché avrebbe dovuto esserci.",
  "the-problem": "Il problema",
  "p-5":
    "Quando si rilascia da soli le cose si rompono in modi prevedibili, e scrivere codice con l’IA li moltiplica tutti.",
  "p-6":
    "Le decisioni passate restano senza documentazione, così il me del futuro non riesce a capire perché il codice è com’è. Le funzioni vanno alla deriva: una specifica nasce come una cosa e ne diventa un’altra, senza traccia del passaggio. Ogni correzione rischia di rompere qualcosa che l’autore originale aveva già deciso, e l’autore originale sono sempre io. Gli assistenti IA riscrivono allegramente un modulo in uno stile che contraddice altri tre moduli collegati e, senza un codice della strada, l’assistente ha ragione: le regole non esistono.",
  "p-7":
    "Sotto a tutto questo c’è il problema della review vuota. La code review è il posto in cui la maggior parte delle culture di ingegneria fa rispettare il gusto. Da soli, non c’è nessuno a fare la review.",
  "p-8":
    "La risposta di un team di dieci è il processo: specifiche, ADR, standard di codice, controlli sui test, requisiti di documentazione, template per le PR. La scommessa che ho fatto quattro mesi fa è che quegli artefatti valgano più per chi sviluppa da solo che per un team, perché chi sviluppa da solo è la persona che più ha bisogno di fidarsi del proprio sé passato.",
  "the-workflow": "Il flusso di lavoro",
  "p-9":
    "Il flusso di lavoro si basa su <a1>Speckit</a1>, un livello di template open source per scrivere specifiche di funzioni con l’aiuto dell’IA. Speckit fornisce le sei fasi e i template; la disciplina sta nel far passare ogni funzione per ogni fase, ogni volta.",
  "p-10":
    "Ogni funzione di olllo, senza eccezioni, passa per queste sei fasi prima che venga scritta una riga di codice di implementazione.",
  "p-11": "Le sei fasi:",
  "list-1": [
    "<code>specify</code> genera una <code>spec.md</code> a partire da una descrizione della funzione in linguaggio comune",
    "<code>clarify</code> porta a galla 3–5 domande mirate sui requisiti ambigui e riscrive le risposte nella specifica",
    "<code>plan</code> produce il design tecnico: modello dei dati, punti di integrazione, dipendenze",
    "<code>tasks</code> produce un elenco di implementazione ordinato per dipendenze, in cui ogni task ha criteri di accettazione e requisiti di copertura dei test",
    "<code>analyze</code> verifica la coerenza tra specifica, piano e task, e intercetta le contraddizioni prima del codice",
    "<code>implement</code> genera il codice un task alla volta, con una verifica locale dei test a ogni passo",
  ],
  "figure-2": {
    alt: "Sei schede per le fasi di Speckit, ciascuna con input, output e quanta attenzione richiede.",
    description:
      "Sei schede di fase in una griglia 2×3, ciascuna con input/output e un’etichetta di carico. Fase 01 specify, CARICO BASSO, descrizione in linguaggio comune → spec.md. Fase 02 clarify, CARICO ALTO (corallo), 3–5 domande sulle ambiguità → spec.md +D/R. Fase 03 plan, CARICO ALTO (corallo), modello dei dati · integrazioni → plan.md. Fase 04 tasks, CARICO MEDIO, elenco ordinato per dipendenze → tasks.md. Fase 05 analyze, CARICO MEDIO, controllo di coerenza → registro tra gli artefatti. Fase 06 implement, CARICO BASSO, esecuzione un task alla volta → codice · test. Sotto, un grafico a linee «Carico di giudizio · dove avvengono le decisioni», inverso alla digitazione: il carico sale in clarify e plan, scende fino a implement.",
  },
  "p-12":
    "Un esempio reale. La funzione <code>036-knowledge-user-context</code> ha sostituito tre schede di onboarding esistenti (contesto di lavoro, preferenze, notifiche) con un unico flusso conversazionale con l’IA. La <code>spec.md</code> ha una vera e propria sezione «Chiarimenti» con cinque coppie D/R nate nella fase clarify. Ognuna è una decisione che, senza il processo, sarebbe stata rilasciata come un presupposto non dichiarato:",
  "quote-1": [
    "<strong>D:</strong> Knowledge deve raccogliere la struttura gerarchica (numero di riporti diretti, rapporto con il manager, cadenza degli 1:1)?",
    "<strong>R:</strong> Sì, completa: numero di riporti diretti, ruolo/titolo del manager (non il nome), cadenza degli 1:1. I nomi delle persone si salvano in Contatti con realName cifrato, accessibili tramite @-menzione. L’utente viene informato della cifratura e della creazione del contatto.",
  ],
  "p-13":
    "Quel singolo chiarimento ha fatto scattare una decisione sulla cifratura, un’integrazione con Contatti e una nuova stringa rivolta agli utenti. Senza il passaggio clarify, almeno una delle tre sarebbe sfuggita o sarebbe stata decisa in silenzio durante l’implementazione.",
  "figure-3": {
    alt: "La sezione dei chiarimenti nella specifica di una funzione, in forma di domande e risposte.",
    description:
      "Una vista renderizzata di specs/036-knowledge-user-context/spec.md § Chiarimenti. Titolo: «Cinque ambiguità emerse e risolte, prima che esistesse un file di task.» Cinque blocchi D/R: D01 Knowledge deve raccogliere la struttura gerarchica (numero di riporti diretti, rapporto con il manager, cadenza degli 1:1)? Sì, completa; sotto, le etichette decisione sulla cifratura, integrazione con i contatti e una nuova stringa rivolta agli utenti. D02 il flusso conversazionale deve essere saltabile o obbligatorio per completare l’onboarding? Saltabile, tre inviti prima di poterlo chiudere; etichette modello di stato dell’onboarding e punto di accesso dalle impostazioni. D03 cosa fa Knowledge delle tre schede di onboarding che sostituisce? Rimozione definitiva, migrazione dei valori, evento di telemetria; etichette script di migrazione e telemetria. D04 locale: come deve gestire Knowledge i nomi dei contatti non inglesi con segni diacritici? Salvati con normalizzazione NFC, ricerca che ignora gli accenti, visualizzazione che conserva i diacritici; etichetta specifica dell’indice di ricerca. D05 qual è la politica di conservazione per le trascrizioni grezze di Knowledge rispetto ai campi strutturati? Trascrizioni eliminate dopo 30 giorni, campi strutturati conservati; etichette hook per la portabilità dei dati e testo sulla privacy.",
  },
  "p-14":
    "Quando comincia l’implementazione, il budget di ambiguità è già speso e implementare è esecuzione, non esplorazione.",
  "p-15":
    "La fase implement è la più rumorosa in qualsiasi flusso di lavoro con l’IA. È lì che l’assistente fa gran parte della digitazione visibile. Ma in ogni funzione di olllo il mio tempo è andato nelle fasi precedenti: leggere le ricerche, affinare la specifica, scegliere la strada più difficile e duratura invece di quella più facile e a breve termine suggerita dalle ricerche. Le fasi clarify e plan esistono per rendere visibili quelle scelte di giudizio. La fase implement esiste per garantire che le decisioni visibili arrivino nel codice. L’IA ha digitato quasi tutto. Non ha deciso niente.",
  "p-16": "La cartella della specifica <code>036</code> finisce per avere nove artefatti:",
  "figure-4": {
    alt: "Albero annotato dei nove file della specifica di una funzione.",
    description:
      "Albero annotato dei file di specs/036-knowledge-user-context/. Quattro slot etichettati SEMPRE in corallo: spec.md (cosa costruiamo e perché), plan.md (come lo costruiamo), tasks.md (passi ordinati per dipendenze), quickstart.md (come eseguire la funzione in locale). Due slot etichettati SPESSO: research.md (riferimenti esterni consultati), decisions.md (scelte non ovvie). Tre slot etichettati AL BISOGNO: data-model.md (modifiche allo schema), contracts/ (contratti delle API), checklists/ (verifiche specifiche della funzione).",
  },
  "p-17":
    "Ogni funzione ha gli stessi nove slot. Non sempre sono tutti pieni; alcuni sono una sola frase. Ma la forma è la stessa, ed è questo che rende leggibili le funzioni di due mesi prima.",
  "the-constitution": "La costituzione",
  "p-18":
    "La costituzione è un unico file, versionato come il codice: <code>.specify/memory/constitution.md</code>, attualmente alla versione 1.7.0, ultimo emendamento 2026-03-23. Dichiara sette principi non negoziabili.",
  "p-19":
    "Ogni principio è dichiarato, tradotto in regola e motivato. Il principio 5 esiste perché una volta ho perso dei dati. Il principio 6 esiste perché esiste l’articolo 17 del GDPR. Il principio 7 esiste perché rilasciavo le voci del changelog in modo discontinuo, finché non le ho rese obbligatorie.",
  "figure-5": {
    alt: "Sette schede, una per principio della costituzione, ciascuna con l’incidente da cui è nata.",
    description:
      "Elenco numerato dei sette principi non negoziabili della costituzione; ogni scheda mostra regola, versione, data e la cicatrice da cui viene. 01 Strategia di test (1.0.0 · 2025-11-09): approccio ibrido alle query, query semantiche per l’interfaccia stabile e data-testid per i contenuti dinamici / sensibili all’i18n; cicatrice: selettori che funzionavano in en-US e si rompevano con i testi in spagnolo. 02 Internazionalizzazione (1.1.0 · 2025-11-17): nessuna stringa rivolta agli utenti scritta direttamente nel codice; tutto passa da next-intl; cicatrice: la stringa di un toast infilata come letterale durante un hotfix. 03 Organizzazione dei componenti (1.2.0 · 2025-12-09): gerarchia a quattro livelli primitive → condivisi → shell → _components della route; cicatrice: due copie della stessa composizione si sono allontanate per tre settimane. 04 Pianificazione dei test (1.3.0 · 2025-12-13): i task di test si generano insieme a quelli di implementazione; i test passano in locale prima della PR; cicatrice: la copertura è andata alla deriva quando i test erano sempre «il prossimo ticket». 05 Migrazioni del database (1.4.0 · 2026-01-13): solo comandi avvolti in dotenv; i presupposti validi solo in produzione sono espliciti; cicatrice: una migrazione eseguita sull’ambiente sbagliato. 06 Portabilità e cancellazione dei dati (1.5.0 · 2026-01-13, evidenziata in corallo su verde petrolio): ogni nuovo modello di dati utente aggiorna i servizi di esportazione + cancellazione con un log di audit; cicatrice: l’articolo 17 del GDPR esiste; i modelli della revisione trimestrale per poco non ci entravano. 07 Manutenzione del changelog (1.6.0 · 2026-02-05): le modifiche visibili agli utenti richiedono una voce, quelle interne no, le ambiguità si risolvono in clarify; cicatrice: tre funzioni rilasciate senza una voce nel changelog, e nessuno a segnalarlo.",
  },
  "p-20":
    "Il file tiene traccia degli emendamenti con il versionamento semantico. Ogni emendamento è una cicatrice.",
  "figure-6": {
    alt: "Cronologia degli emendamenti alla costituzione, ciascuno con ciò che l’ha provocato.",
    description:
      "Cronologia verticale degli emendamenti alla costituzione; ogni voce mostra versione, emendamento e data, con una nota in corsivo di una riga su ciò che l’ha provocato. 1.0.0 (2025-11-09) Costituzione iniziale: principio fondativo. 1.1.0 (2025-11-17) Aggiunta Internazionalizzazione: stringhe scritte nel codice scoperte sul campo. 1.2.0 (2025-12-09) Aggiunta Organizzazione dei componenti: deriva tra componenti quasi duplicati. 1.3.0 (2025-12-13) Aggiunta Pianificazione dei test: test rilasciati in un secondo momento, copertura andata alla deriva. 1.3.1 (2026-01-02) Aggiunta la governance Revisione dei workaround: due workaround sono sopravvissuti al loro motivo. 1.4.0 (2026-01-13) Aggiunta Migrazioni del database: ne ho sentito la mancanza in un passaggio in produzione. 1.5.0 (2026-01-13, con accento ambra) Aggiunta Portabilità e cancellazione dei dati: il lavoro su GDPR/CCPA ha fatto emergere la lacuna. 1.6.0 (2026-02-05) Aggiunta Manutenzione del changelog: rilasci senza voci, resa obbligatoria. 1.7.0 (2026-03-23, con accento corallo) Aggiunta Verifica locale dei test: un errore in CI che in locale si sarebbe scoperto in 15s.",
  },
  "the-gates": "I controlli",
  "p-21":
    "Senza qualcosa che li faccia rispettare, i principi non sono niente. È nei controlli che la disciplina comincia a fruttare.",
  "figure-7": {
    alt: "Il percorso da una modifica al codice alla produzione, con i suoi sei controlli.",
    description:
      "Un percorso «modifica al codice → produzione» con sei tacche in alto e, sotto, una griglia 2×3 di schede dei controlli. Controllo 01 Prima del merge · CI (.github/workflows/ci.yml): test unitari sul pacchetto del database, sull’app e sui pacchetti condivisi; basta un test fallito, nessuna eccezione del tipo «in locale l’ho eseguito». Controllo 02 Prima della PR · flusso di lavoro (speckit · fase implement): i test interessati devono essere eseguiti e passare in locale prima che venga creata una PR; garantito dai template e dalla memoria muscolare. Controllo 03 Documentazione · artefatti (specs/NNN-*/): spec.md, plan.md, tasks.md esistono; i task citano i principi per numero; le voci di changelog mancanti emergono nella fase analyze. Controllo 04 Sicurezza · quattro workflow (sast / dast / secrets / dep-audit): SAST, DAST, scansione dei segreti, audit delle dipendenze a ogni push; una chiave API scritta nel codice non entrerebbe nemmeno se mi sfuggisse nell’autorevisione. Controllo 05 Comportamento dell’IA · eval (.github/workflows/ai-eval.yml): test sull’output del modello in CI, modifiche ai prompt vincolate a un comportamento misurabile; intercetta le modifiche ai prompt che mandano alla deriva l’output a valle. Controllo 06 Contesto vivo · CLAUDE.md (radice del repo): l’assistente lo legge a ogni sessione, le convenzioni si aggiornano nella stessa PR; i suggerimenti restano allineati invece di scivolare verso le abitudini dei dati di addestramento.",
  },
  "pre-merge-via-ci": "Prima del merge, con la CI",
  "p-22":
    "Ogni PR esegue i test unitari sul pacchetto del database, sull’app e sui pacchetti condivisi, tramite <code>.github/workflows/ci.yml</code>. La build fallisce se fallisce un qualsiasi test. Nessuna eccezione del tipo «in locale l’ho eseguito».",
  "pre-pr-via-the-workflow-itself": "Prima della PR, con il flusso di lavoro stesso",
  "p-23":
    "Il passo <code>implement</code> di speckit si rifiuta di creare una PR se i test interessati non sono stati eseguiti e superati in locale. Quella regola vive nella costituzione (principio 4) e nei template di speckit, quindi è garantita sia dal comportamento dell’assistente sia dalla mia memoria muscolare.",
  "documentation-via-required-artifacts": "Documentazione, con artefatti obbligatori",
  "p-24":
    "Una funzione non è completa finché non esistono <code>spec.md</code>, <code>plan.md</code> e <code>tasks.md</code>. I task di implementazione citano i principi della costituzione per numero. Quando una nuova funzione visibile agli utenti viene rilasciata senza una voce nel changelog, la fase <code>analyze</code> lo segnala.",
  "security-via-four-dedicated-workflows": "Sicurezza, con quattro workflow dedicati",
  "p-25":
    "SAST, DAST, scansione dei segreti e audit delle dipendenze girano a ogni push. Già solo l’esistenza di <code>security-secrets.yml</code> significa che una chiave API scritta nel codice non entra, nemmeno se mi sfugge nell’autorevisione.",
  "ai-behavior-via-evals": "Comportamento dell’IA, con le eval",
  "p-26":
    "<code>ai-eval.yml</code> esegue in CI dei test sull’output del modello. Senza questo controllo sarebbe facilissimo, anche solo per distrazione, cambiare un prompt senza verificare l’output a valle; con questo controllo, le modifiche ai prompt sono vincolate a un comportamento misurabile.",
  "living-context-via-claude-md": "Contesto vivo, con CLAUDE.md",
  "p-27":
    "L’assistente legge <code>CLAUDE.md</code> a ogni sessione. Quando le convenzioni evolvono, il file viene aggiornato nella stessa PR che cambia la convenzione. I suggerimenti dell’assistente restano allineati agli standard attuali invece di scivolare verso le abitudini dei dati di addestramento.",
  "what-the-gates-didnt-catch": "Cosa i controlli non hanno intercettato",
  "p-28":
    "La maggior parte dei casi di studio sui processi di ingegneria racconta di quella volta in cui il controllo ha intercettato un bug. Questo racconta una storia diversa: la volta in cui il controllo non l’ha fatto, e che cosa ne è venuto fuori.",
  "p-29":
    "Il 13 gennaio 2026 ho aggiunto alla costituzione il principio 6: ogni nuovo modello di dati utente deve aggiornare i servizi di esportazione e cancellazione. Il principio è stato aggiunto durante il lavoro su GDPR/CCPA, quando avevo appena costruito quei servizi e scoperto che «ogni modello» era un elenco più lungo di quanto avessi immaginato.",
  "p-30":
    "Diciotto giorni dopo, il 31 gennaio 2026, ho fatto push di <code>ea14b27</code> direttamente su master: <code>fix(database): add quarterly review models to user data services</code>. Una funzione che avevo rilasciato tra quelle due date aveva aggiunto nuovi modelli di dati utente senza aggiornare i servizi. Il principio esisteva. A farlo rispettare ero ancora io. Mi è sfuggito durante lo sviluppo della funzione, l’ho trovato più tardi nell’autorevisione e l’ho corretto con un push diretto.",
  "p-31":
    "È un incidente sfiorato, ed è proprio il tipo di incidente sfiorato che il resto della costituzione serve a rendere più raro. Con questo in mente, la cronologia delle versioni si rilegge così:",
  "list-2": [
    "1.6.0 (2026-02-05) ha aggiunto Manutenzione del changelog dopo che avevo rilasciato funzioni senza voci nel changelog",
    "1.4.0 e 1.5.0 (2026-01-13) hanno aggiunto Migrazioni del database e Portabilità dei dati il giorno in cui ho sentito la mancanza di entrambe",
    "1.3.0 (2025-12-13) ha aggiunto Pianificazione dei test dopo che avevo rilasciato i test come lavoro successivo e visto la copertura andare alla deriva",
    "1.7.0 (2026-03-23) ha aggiunto Verifica locale dei test durante lo sviluppo della funzione 038, dopo un errore in CI che in locale si sarebbe scoperto in quindici secondi",
  ],
  "p-32":
    "Ogni emendamento è un post-mortem codificato come regola. Letta dall’inizio alla fine, la cronologia delle versioni è un programma di studi: ogni lezione che vorrei insegnare alla prossima persona il primo giorno, nell’ordine in cui l’ho imparata a mie spese.",
  "figure-8": {
    alt: "Due pannelli che mostrano un errore che i controlli non hanno intercettato.",
    description:
      "Due pannelli impilati che mostrano un incidente sfiorato. In alto a sinistra («Il principio»): Principio 06 · 2026-01-13, ogni nuovo modello di dati utente deve aggiornare i servizi di esportazione e cancellazione. In alto a destra («La correzione», verde petrolio): ea14b27 → master · 2026-01-31, fix(database): add quarterly review models to user data services. Sotto, una cronologia «18 giorni · il principio esisteva · a farlo rispettare ero ancora io»: Costituzione v1.5.0 (2026-01-13) aggiunge il principio 6; Funzione rilasciata (2026-01-18) aggiunge i modelli della revisione trimestrale, servizi non aggiornati; Merge successivi (2026-01-25) la codebase continua a crescere sopra la lacuna; ea14b27 → master (2026-01-31, con accento corallo) push diretto, fix(database): add quarterly review models to user data services.",
  },
  "the-outcome": "Il risultato",
  "p-33":
    "38 feature branch numerati, rilasciati tra dicembre 2025 e marzo 2026. Branch da <code>001</code> a <code>040</code>, con due salti dove alcune funzioni sono state accorpate. Ognuno ha seguito lo stesso flusso di lavoro a sei fasi. Ognuno ha prodotto gli stessi nove artefatti nella cartella della specifica. Ognuno è stato vincolato a test e documentazione prima del merge.",
  "p-34":
    "La coerenza misurabile: una funzione di due mesi fa si legge in minuti, non in ore. La specifica mi dice cosa abbiamo deciso, i chiarimenti mi dicono perché, i task mi dicono cosa è stato costruito, la costituzione mi dice quali regole valevano. Niente archeologia. Solo lettura.",
  "p-35":
    "Il compromesso non ha mai riguardato la velocità; riguardava il debito. Ogni startup che ho visto crescere ha sbattuto contro lo stesso muro: al secondo anno le cose cominciano a rompersi perché l’osservabilità iniziale era scarsa, i test iniziali erano inadeguati, le decisioni iniziali non erano scritte. Aggiungere quelle cose a posteriori, su larga scala, costa più di quanto sarebbe costato costruirle il primo mese. Speckit e la costituzione erano la scommessa di poter pagare quel costo in anticipo, a ogni funzione, e rilasciare una codebase senza una parete di debito da scalare più tardi.",
  "what-id-port-to-a-team": "Cosa porterei in un team",
  "p-36": "Universale, da avere il primo giorno:",
  "list-3": [
    "La costituzione come codice, versionata con gli emendamenti",
    "La fase <code>clarify</code> di speckit come passaggio obbligatorio per la specifica di qualsiasi funzione",
    "I task di test nello stesso file di quelli di implementazione, non in un secondo momento",
    "Ogni regola non negoziabile fatta rispettare dalla CI, non dalla convenzione",
  ],
  "p-37": "Solo per chi lavora da solo, in un team probabilmente da tagliare:",
  "list-4": [
    "La cartella completa della specifica, con nove artefatti. Una versione per team li ridurrebbe a tre: <code>spec.md</code>, <code>plan-plus-tasks.md</code>, <code>decisions.md</code>.",
    "L’obbligo, nella fase <code>implement</code>, che l’assistente esegua i test in locale. In un team, il controllo è la CI.",
    "Il passaggio clarify del principio 7, «nel dubbio, chiedere», per le voci del changelog. Un team lo codificherebbe nel template delle PR e salterebbe il giro di chiarimenti.",
  ],
  "p-38":
    "Il limite più grande, e la parte che reimposterei prima di portare questo approccio in un team, è che Speckit è stato costruito per un solo autore. Gli artefatti che produce (<code>spec.md</code>, <code>plan.md</code>, <code>tasks.md</code>, <code>decisions.md</code>) sono eccellenti per la comunicazione tra me e il me del futuro. Sono difficili da condividere per avere feedback in corso d’opera. Non c’è un buon modo per un collega di commentare un piano ancora in scrittura, nessun modo per un designer di dire la sua su un chiarimento prima che sia risolto, nessun modo di dividere un piano in alternative e scegliere tra queste. Una versione per team di questo approccio ha bisogno di un livello collaborativo: uno spazio condiviso per le specifiche in corso, thread di commenti asincroni sui chiarimenti, ramificazione e revisione dei piani. È la prossima cosa che costruirei se lo portassi in un team.",
  "p-39":
    "Lacuna secondaria: un flusso ADR leggero, al di fuori delle funzioni. Le decisioni trasversali («passare dalla ricerca full-text di Postgres a pgvector») oggi vivono nella specifica della funzione che per caso le tocca, che è il posto sbagliato. La cartella <code>specs/adr/</code> esiste ma è poco usata.",
  "figure-9": {
    alt: "Due elenchi: pratiche da portare in qualsiasi team e pratiche adatte solo a chi costruisce da solo.",
    description:
      "Due pannelli impilati che dividono le pratiche in «Universali · da avere il primo giorno» (4 pratiche, accento verde petrolio) e «Solo per chi lavora da solo · da tagliare in un team» (3 pratiche, accento corallo). Universali: 01 Costituzione come codice: versionata con gli emendamenti, serve a ogni team; 02 Clarify come passaggio obbligatorio: la specifica di qualsiasi funzione passa per 3–5 domande sulle ambiguità; 03 Task di test accanto all’implementazione: stesso file di task, non un ticket successivo; 04 Ogni regola fatta rispettare dalla CI: ciò che non è negoziabile vive nella CI, non nella convenzione. Solo per chi lavora da solo: cartella della specifica con nove artefatti (→ 3 file), la versione per team si riduce a spec.md, plan-plus-tasks.md, decisions.md; test locali nella fase implement (→ solo CI), in un team il controllo è la CI, la verifica locale prima della PR è una stampella per chi lavora da solo; clarify per il changelog (→ template delle PR), in un team si codifica nel template delle PR e si salta il giro di chiarimenti. Riquadro in fondo: «La prima lacuna da colmare»: speckit è stato costruito per un solo autore; a un team serve un livello collaborativo: specifiche in corso condivise, commenti sui chiarimenti, ramificazione dei piani.",
  },
  "why-the-discipline-compounds": "Perché la disciplina frutta nel tempo",
  "p-40":
    "La disciplina di processo sembra un peso inutile fino al momento in cui non lo è più, e di solito quel momento arriva sei settimane dopo una decisione che ora torna a perseguitare chi l’ha presa. Chi sviluppa da solo non ha un ingegnere senior in fondo al corridoio a cui chiedere. Ha il proprio sé passato, che avrà lasciato degli appunti oppure no.",
} satisfies typeof En.cultureAsCode;
