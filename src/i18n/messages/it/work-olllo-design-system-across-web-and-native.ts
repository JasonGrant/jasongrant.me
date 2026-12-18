import type * as En from "../en/work-olllo-design-system-across-web-and-native";

// The Italian text of the design system study. A machine translation of the English file of the
// same name, labelled as such on the site.
export const designSystemAcrossWebAndNative = {
  "cross-platform-consistency-is-a-systems-problem-until-its-a-platform-problem":
    "La coerenza tra piattaforme è un problema di sistema finché non diventa un problema di piattaforma",
  "p-1":
    "Cosa ho imparato cercando di mantenere coerenti tre superfici senza un team di design. Perché nell’era dell’IA le librerie di componenti non bastano più. E le ragioni di ciò che costruirei al loro posto, la prossima volta che qualcuno mi mette in mano un monorepo vuoto e una chiave API di Claude.",
  opening: "Apertura",
  "p-2":
    "La coerenza tra piattaforme è un problema di sistema finché non diventa un problema di piattaforma. È la versione breve di ciò che ho imparato cercando di mantenere visivamente coerenti tre superfici di olllo.",
  "p-3":
    "La versione lunga ha due livelli, e il caso di studio deve percorrerli entrambi. Il primo è il lavoro in sé: shadcn/ui come base di primitive, NativeWind per portare la sintassi di Tailwind nell’app mobile Expo, una gerarchia dei componenti a quattro livelli fatta rispettare dalla costituzione del progetto, un manifest Next.js che rende il web installabile come PWA. Il secondo è essermi reso conto che quello che avevo non era un design system. Era una libreria di componenti con le parole «design system» scritte sul pacchetto.",
  "p-4":
    "Quella distinzione era scomoda in modo utile. Prima di olllo avevo costruito quattro design system (uno in Angular, uno in web component, uno in React e uno sopra Chakra UI) e da tutti avevo tratto la stessa lezione. I componenti non sono il sistema. I pattern lo sono. Lo sono le istruzioni su come un pulsante, un’intestazione e una sezione interagiscono quando compaiono insieme. Lo sono i token per colore, spaziatura, scala tipografica e movimento. Lo è il contratto di accessibilità. Lo è il livello di visualizzazione che permette a chi non è ingegnere di vedere cosa produce il sistema. Una libreria di componenti è un ingrediente. Un design system è la ricetta.",
  "p-5":
    "Lo sapevo fin dall’inizio. Ho costruito lo stesso una libreria di componenti, l’ho chiamata design system e sono andato avanti. Poi l’IA ha cominciato a comporre i miei componenti, e il divario tra ciò che avevo e ciò che mi serviva si è fatto sentire con forza.",
  "what-i-actually-built": "Cosa ho costruito davvero",
  "p-6":
    "Da fuori <code>packages/design-system</code> sembra un design system. Dentro, è una libreria di componenti ben organizzata:",
  "p-7":
    "Sotto c’è questo: shadcn/ui nello stile New York, colore di base neutro, variabili CSS per i temi, lucide per le icone e una famiglia di componenti kibo-ui aggiunta apposta per le superfici di chat e di IA. L’app mobile usa lo stesso vocabolario di classi Tailwind tramite NativeWind, con un <code>tailwind.config.ts</code> separato che rispecchia la configurazione web dove può. La PWA è l’app Next.js con un manifest dichiarato in <code>apps/app/app/manifest.ts</code>, quindi «tre superfici» è onesto, ma la terza superficie è la seconda con un involucro.",
  "p-8":
    "La collocazione dei componenti è governata dalla gerarchia a quattro livelli della costituzione del progetto: primitive del design system, componenti condivisi nell’app, componenti della shell di layout e componenti di route. Quella gerarchia era la cosa più vicina a una vera documentazione dei pattern in tutto il progetto, ed è documentata e fatta rispettare tramite speckit (ne parla <a1>La cultura come codice</a1>).",
  "figure-1": {
    alt: "Diagramma dei quattro livelli di componenti, dalle primitive del design system ai componenti delle funzioni.",
    description:
      "Quattro livelli impilati della gerarchia dei componenti: Livello 01 primitive del design system in packages/design-system/components/ui/, Livello 02 primitive composte condivise nell’app, Livello 03 cornice della pagina nella shell di layout, Livello 04 componenti di route limitati a una singola route.",
    caption:
      "La gerarchia a quattro livelli della costituzione del progetto. Il confine che ogni livello fa rispettare è l’unica documentazione formale dei pattern che il sistema possiede.",
  },
  "p-9":
    "Quello che manca in questo quadro, se lo si confronta con uno qualsiasi dei quattro design system su cui avevo lavorato prima, è tutto ciò che trasforma una libreria di componenti in un design system: pattern di composizione documentati (quando usare una Card, un Item o un Field, e cosa dovrebbero contenere), token e linee guida per il movimento, un contratto di accessibilità dalle scelte nette che vada oltre ciò che offre shadcn, un livello di visualizzazione che mostri i pattern e non i singoli componenti, e un posto in cui chi non è ingegnere possa esaminare il risultato del sistema senza leggere codice.",
  "p-10":
    "Non ho costruito niente di tutto questo. Ho rilasciato con ciò che bastava a un solo ingegnere che compone componenti a mano o con un prompt, e il caso di studio che segue è il prezzo di quella decisione.",
  "figure-2": {
    alt: "Una scatola di componenti con frecce verso domande aperte su token, pattern e accessibilità.",
    description:
      "Una libreria di componenti ben organizzata: 50+ primitive shadcn/ui dentro una scatola, con frecce tratteggiate che puntano verso domande senza risposta su token, pattern e contratto di accessibilità.",
  },
  "figure-3": {
    alt: "Diagramma dei componenti circondati dai livelli che li vincolano; solo i componenti sono stati rilasciati.",
    description:
      "I componenti più i livelli che li vincolano: token, pattern, accessibilità e visualizzazione collegati intorno a un nodo centrale, i componenti, segnato come l’unico pezzo davvero rilasciato.",
  },
  "what-shadcn-ui-gave-me-and-what-it-didnt": "Cosa mi ha dato shadcn/ui, e cosa no",
  "p-11":
    "Nel momento in cui olllo è stato costruito, shadcn/ui era il livello di primitive giusto. La flessibilità è reale (ogni componente vive nella propria codebase, personalizzabile fino al singolo file), l’ampiezza conta (50+ primitive di UI, più i componenti di chat e IA di kibo-ui, mi hanno fatto risparmiare settimane proprio sulle superfici dell’assistente) e l’integrazione con Tailwind e con gli strumenti di IA che gli ruotano intorno non aveva rivali all’inizio del 2026.",
  "p-12":
    "E non è un design system. Niente in shadcn/ui dice quando usare una <code>Card</code>, un <code>Item</code> o un <code>Field</code> per un elenco di traguardi. Niente vincola la dimensione di un pulsante al pattern dell’intestazione di pagina. Niente documenta la composizione. La libreria consegna i componenti e si fa da parte, ed è esattamente ciò che la rende utile ed esattamente ciò che la rende insufficiente quando è l’unico artefatto al posto di un design system.",
  "p-13":
    "Sceglierei ancora shadcn/ui? No. Da quando è iniziato olllo il calcolo è cambiato in due modi, ed entrambi spingono verso la costruzione di qualcosa su misura.",
  "p-14":
    "Il primo cambiamento è in ciò a cui do peso. Oggi la stabilità a lungo termine conta per me più di allora. shadcn mette nella codebase componenti che diventano di chi li usa, ed è un bene, ma le convenzioni che li circondano continuano a spostarsi. Tailwind ha il suo ciclo di versioni con modifiche incompatibili. Sul lato mobile, la combinazione di NativeWind e Tailwind aggiunge un’altra parte in movimento. Un sistema su misura ha una sola superficie di stabilità, il codice che ho scritto io, senza versioni disallineate tra i livelli e senza convenzioni altrui che cambiano sotto i piedi.",
  "p-15":
    "Il secondo cambiamento è la capacità dell’IA. All’inizio di olllo «costruire da zero» richiedeva tempi proibitivi, perché i design system su misura sono mesi di lavoro ripetitivo di impalcatura. L’assistenza dell’IA è migliorata abbastanza da rendere lo stesso lavoro molto più rapido. La strada su misura, allora impraticabile accanto al lavoro sul prodotto, oggi è praticabile, e nel lungo periodo mi porterebbe in un posto migliore di quello a cui porta shadcn.",
  "p-16":
    "In sintesi: shadcn era giusto per il punto in cui ero. Il compromesso è cambiato. Il prossimo sistema che costruirò sarà mio da cima a fondo, con l’IA che accelera la costruzione e non una libreria di terze parti che accelera la mia dipendenza.",
  "the-ai-composition-problem": "Il problema della composizione con l’IA",
  "p-17":
    "L’episodio più chiaro che ho per questo caso di studio è piccolo, specifico e ricorrente.",
  "p-18":
    "Il pattern standard per l’intestazione di pagina di un SaaS è un titolo a sinistra, dei breadcrumb facoltativi sopra e un pulsante di call to action principale all’estrema destra. In tutta la parte autenticata di olllo quel pattern compare in ogni vista elenco e in quasi tutte le viste di dettaglio: Traguardi, Obiettivi, Riflessioni, Impostazioni, tutte. Il pulsante all’estrema destra è l’azione principale della pagina: <em>Nuovo traguardo</em>, <em>Aggiungi obiettivo</em>, <em>Inizia riflessione</em>. Per quel pulsante esiste un solo trattamento visivo canonico, e non dovrebbero mai esserci variazioni.",
  "p-19":
    'In trentotto funzioni numerate, l’IA ha reso quel pulsante a volte come <code>size="default"</code> e a volte come <code>size="sm"</code>. Non perché il prompt chiedesse variazioni. Non perché le volessi io. Il modello sceglieva una dimensione, spesso quella giusta, a volte una più piccola, senza un modo affidabile di prevedere quale.',
  "p-20":
    "Ho aggiunto verifiche e contrappesi. Le convenzioni sui componenti in CLAUDE.md. Esempi nel file di specifica più vicino. Una nota nella costituzione. Vincoli a livello di tipi, dove riuscivo a spingerli. Le variazioni continuavano.",
  "figure-4": {
    alt: "Due intestazioni di pagina di olllo con pulsanti di dimensioni diverse.",
    description:
      "Due intestazioni di pagina dell’app olllo affiancate: Traguardi con size=default (36px) a sinistra, Obiettivi con size=sm (28px) a destra, entrambe generate dallo stesso pattern canonico.",
    caption:
      "La variazione che gli utenti sentono senza saperla nominare. La libreria di componenti la permette; il design system che avrebbe dovuto impedirla non esiste.",
  },
  "p-21": "La diagnosi ha due parti.",
  "p-22":
    "La prima parte è una mancanza della libreria di componenti. Il componente <code>Button</code> di shadcn accetta una prop <code>size</code> con i valori <code>default</code>, <code>sm</code>, <code>lg</code> e <code>icon</code>, e <em>il componente non codifica il pattern dell’intestazione di pagina</em>. Non c’è una variante di <code>Button</code> chiamata <code>pageHeaderPrimary</code> e bloccata sulla dimensione canonica. La libreria di componenti è giustamente generica e, a torto, muta sul pattern.",
  "p-23":
    'La seconda parte è quella dell’IA, ed è la parte nuova. Uno sviluppatore che compone i componenti a mano e da solo, con una libreria di componenti e senza un design system, nel tempo sarà ragionevolmente coerente, perché le sue mani hanno una memoria che il file system non ha. Uno sviluppatore che lavora da solo e li compone con un assistente IA perde del tutto il vantaggio di quella memoria delle mani. L’assistente ha un’opinione sulla dimensione del pulsante ogni volta che genera un’intestazione di pagina, e l’opinione va alla deriva. Il prompt di oggi produce <code>size="default"</code>. Il prompt della settimana prossima, senza alcun cambiamento rilevante nel contesto, produce <code>size="sm"</code>. Il modello non sbaglia; sta facendo un’inferenza corretta da una libreria che non vincola la scelta.',
  "p-24":
    "Non è un problema di shadcn. È un problema di categoria. Le librerie di componenti davano per scontato che fosse lo sviluppatore a garantire la coerenza. Con l’IA in mezzo, le decisioni di composizione le prende l’assistente, e una libreria che non codifica i pattern verrà composta in modo incoerente.",
  "p-25":
    "L’era dell’IA sposta il design system da <em>utile</em> a <em>necessario</em>. Senza, ogni prompt è una piccola scommessa sul fatto che il modello ricordi che aspetto ha la coerenza in quel progetto. Alcune di quelle scommesse vanno a segno. Ne vanno male abbastanza perché un lettore attento senta l’incoerenza, anche se non sa darle un nome.",
  "p-26":
    "Quella sensazione è ciò che gli utenti intendono quando dicono che un prodotto ha qualcosa che non va, senza riuscire a indicare nulla di preciso. È la grana di un sistema incoerente, e le librerie di componenti da sole non possono evitarla.",
  "why-flexibility-is-the-cost": "Perché la flessibilità è il costo",
  "p-27":
    "La lettura più profonda vale per qualsiasi libreria di componenti flessibile usata come fondamenta di un prodotto coerente, non solo per shadcn o Tailwind.",
  "p-28":
    "Più la libreria è flessibile, più sono le variazioni tra cui un assistente IA può scegliere a ogni prompt. Ogni prop, ogni variante, ogni dimensione, ogni classe di spaziatura è un grado di libertà per il modello. Una libreria con cinque dimensioni di pulsante genera più variazione visiva di una che ne ha due. Una libreria in cui le Card possono contenere qualsiasi cosa genera più variazione di una con un pattern rigido di slot. Una libreria in cui il margine può essere una qualsiasi di venti classi Tailwind genera più variazione di una con tre token di spaziatura predefiniti.",
  "figure-5": {
    alt: "Grafico a linee: più libertà dà una libreria, più il prodotto sembra incoerente.",
    description:
      "Un grafico a linee che mette in relazione l’incoerenza percepita e i gradi di libertà della libreria. La linea della composizione umana sale dolcemente da bassa a media; quella della composizione con l’IA la segue finché il sistema è strettamente vincolato, ma si impenna nel territorio di shadcn/Tailwind e arriva ad «alta» quando la flessibilità è totale.",
    caption:
      "La composizione con l’IA trasforma la flessibilità in incoerenza molto più in fretta di una persona. Il punto di svolta arriva intorno ai gradi di libertà di shadcn/Tailwind.",
  },
  "p-29":
    "È esattamente il motivo per cui shadcn e Tailwind piacciono tanto. La flessibilità è il loro pregio. Prima dell’IA, quella flessibilità permetteva a chi sviluppa da solo di rilasciare in fretta e adattare tutto. Nell’era degli strumenti di IA, la stessa flessibilità è ciò che fa funzionare v0, Lovable, Bolt e generatori simili: il modello può soddisfare quasi qualsiasi prompt perché le primitive di base si possono assemblare in quasi qualsiasi risultato.",
  "p-30":
    "La stessa proprietà che rende una libreria adatta agli strumenti di IA che costruiscono è ciò che la rende inadatta agli strumenti di IA che compongono dentro un prodotto esistente. Quando l’obiettivo è un’interfaccia dalle scelte nette, che dia la stessa sensazione su più di quaranta superfici, la flessibilità è il nemico. I migliori design system sono quelli con più vincoli: un solo modo giusto di rendere un’intestazione di pagina, un solo modo giusto di disporre una scheda, un solo modo giusto di spaziare un form. I vincoli sono il modo in cui il sistema resta il sistema in centinaia di composizioni.",
  "figure-6": {
    alt: "Due schede che confrontano ciò che serve a chi costruisce e a chi compone da una libreria di componenti.",
    description:
      "Due schede etichettate MODALITÀ COSTRUZIONE (v0, Lovable, Bolt: la flessibilità permette al modello di soddisfare qualsiasi prompt) e MODALITÀ COMPOSIZIONE (dentro un prodotto dalle scelte nette: la flessibilità è l’origine della deriva), sotto il titolo «la stessa proprietà che rende una libreria adatta agli strumenti che costruiscono è ciò che la rende inadatta agli strumenti che compongono dentro un prodotto esistente.»",
    caption:
      "La modalità costruzione e la modalità composizione chiedono proprietà opposte alle stesse primitive.",
  },
  "p-31":
    "Rispetto all’obiettivo della coerenza, shadcn e Tailwind stanno esattamente all’estremo sbagliato di quello spettro. Non è una critica alle librerie; è riconoscere che le stesse primitive, usate in due modalità (costruire qualcosa in fretta, oppure comporre con coerenza dentro qualcosa che esiste già), richiedono proprietà opposte.",
  "the-platform-problem-reveals-itself": "Il problema di piattaforma si rivela",
  "p-32":
    "Anche se ogni componente fosse stato perfettamente coerente in tutta la codebase, in alcuni punti la coerenza tra piattaforme sarebbe stata comunque l’obiettivo sbagliato.",
  "p-33":
    "NativeWind mi ha permesso di portare la sintassi delle classi Tailwind nell’app mobile Expo, e questo ha reso economico scrivere gli stili. Non ha portato con sé le convenzioni della piattaforma. Chi usa iOS si aspetta che uno sheet salga dal basso con una curva di animazione precisa, si chiuda con un gesto preciso e segua le convenzioni di sistema per sfocatura e profondità. Chi usa Android si aspetta impostazioni diverse. Chi usa il web non si aspetta né le une né le altre. Le classi Tailwind non traducono niente di tutto questo; traducono proprietà visive.",
  "p-34":
    "Il risultato era un’app mobile che, a livello di pixel, <em>appariva</em> coerente con la web app e che in mano <em>dava la sensazione</em> di essere leggermente fuori posto. Non rotta. Non inutilizzabile. Ma con quel tipo di stonatura sottile che gli sviluppatori nativi notano in un secondo e che le app con un livello di traduzione non riescono mai a togliersi del tutto.",
  "p-35":
    "<a2>Architettura in solitaria</a2> racconta nel dettaglio il ripensamento più ampio su Expo. Il punto di vista del design system è specifico: la coerenza tra piattaforme era, a posteriori, l’obiettivo sbagliato per metà delle superfici. A chi usa iOS nativo non serve un pulsante identico alla sua controparte web. Serve un pulsante che usi il comportamento alla pressione nativo di iOS, il feedback aptico e il peso visivo tipico della piattaforma. La coerenza tra piattaforme che stavo proteggendo non proteggeva nessuno.",
  "p-36":
    "L’inquadramento giusto, con il senno di poi: ci sono superfici in cui la coerenza tra piattaforme è un pregio (marchio, testi, colore identitario) e superfici in cui è una tassa (pattern di interazione, transizioni, vocabolario dei gesti). Un design system che non distingue tra le une e le altre le sbaglierà entrambe.",
  "the-storybook-gap": "La lacuna di Storybook",
  "p-37":
    "Le librerie di componenti hanno bisogno di un livello di visualizzazione. Nella comunità React la risposta predefinita è Storybook, e Storybook porta con sé i propri attriti.",
  "p-38":
    "La compatibilità tra le versioni è la parte peggiore. I passaggi di versione principale rompono le story, a volte in silenzio. Gli ecosistemi di add-on restano indietro rispetto ai rilasci del core. Passare da CSF 2 a CSF 3 non è stata una migrazione gratuita. Un monorepo che esegue Storybook con un’app Next.js 16 e un design system separato basato su Vite ha almeno tre punti in cui le versioni possono non andare d’accordo, e a volte succede.",
  "p-39":
    "Ho rilasciato Storybook in <code>apps/storybook</code> perché l’alternativa era non avere nessun livello di visualizzazione. Non l’ho mantenuto con la stessa cura del resto del monorepo. Le story si sono allontanate dai loro componenti. Alcune sono state riscritte a ogni aggiornamento di Storybook. Alla fine del progetto, Storybook era un cimitero di documentazione vera a metà, che è peggio di nessuna documentazione in un modo preciso: chi legge si fida di uno Storybook vero a metà come si fiderebbe di uno completo, e viene portato fuori strada.",
  "p-40":
    "La lezione non è che Storybook sia fatto male. Storybook risolve un problema reale, e all’inizio del 2026 non c’è un’alternativa chiaramente migliore. La lezione è che avere il livello di visualizzazione come infrastruttura separata, con il proprio ciclo di aggiornamento, il proprio catalogo di add-on e la propria configurazione, è un errore strutturale che il settore non ha ancora corretto.",
  "p-41":
    "Un design system degno di questo nome non dovrebbe richiedere che il suo livello di visualizzazione sia un framework separato con rotture separate. Componenti, pattern, token, test di accessibilità e documentazione visiva dovrebbero vivere in un unico sistema che si aggiorna tutto insieme.",
  "what-id-take-into-another-product": "Cosa porterei in un altro prodotto",
  "p-42":
    "Costruire da me il livello delle primitive, con l’aiuto dell’IA, invece di ricorrere a shadcn/ui. Oggi la strada su misura è praticabile come non lo era quando è iniziato olllo. La stabilità a lungo termine (possedere ogni componente, ogni token, ogni pattern, senza versioni disallineate tra i livelli) oggi per me vale più dell’accelerazione del primo giorno offerta da shadcn.",
  "p-43":
    "Trattare la libreria di componenti come un ingrediente, non come l’intero sistema. Documentare in modo esplicito i pattern di composizione, in un posto che gli assistenti IA leggeranno a ogni sessione. CLAUDE.md è uno di questi posti; una versione più ricca sarebbe un <code>patterns.md</code> per pacchetto, con esempi concreti di buona composizione e di cosa evitare.",
  "p-44":
    "Distinguere la coerenza tra piattaforme dalla traduzione tra piattaforme. Marchio e identità dovrebbero essere coerenti su tutte le superfici. I pattern di interazione dovrebbero seguire le convenzioni della piattaforma. La sintassi di Tailwind si può portare da una superficie all’altra, se aiuta, ma bisogna smettere di fingere che il risultato sia lo stesso prodotto ovunque.",
  "p-45":
    "Fare a meno di Storybook, a meno che e finché non cambi qualcosa di fondamentale nel modo in cui viene mantenuto. Usare una soluzione più piccola e circoscritta (una sola route di documentazione nel pacchetto del design system, generata dal codice reale, aggiornata al momento della build) finché il settore non produce un livello di visualizzazione unificato che non si rompa da solo.",
  "p-46":
    "Quello che non porterei con me in nessun caso è la convinzione non detta che una libreria di componenti più dei token equivalga a un design system. Non è così, e il prossimo prodotto che costruirò sarà onesto su questo dal primo giorno.",
  "the-future-id-build-toward": "Il futuro verso cui costruirei",
  "p-47":
    "Il futuro dei design system nell’era dell’IA è un unico sistema integrato, non un mosaico di sistemi separati.",
  "p-48":
    "Oggi chi lavora da solo in modo responsabile incolla insieme diversi pezzi: una libreria di primitive, un livello di token, test di accessibilità separati, la documentazione dei pattern in CLAUDE.md o simili, Storybook per la revisione visiva, una libreria per il movimento e la memoria delle mani dello sviluppatore a tenere insieme il tutto. Ogni pezzo ha il proprio ciclo di aggiornamento e il proprio modo di restare indietro. È nelle fessure tra un pezzo e l’altro che l’IA compone in modo incoerente.",
  "figure-7": {
    alt: "Elenco dei sette pezzi separati che oggi formano un design system.",
    description:
      "Un elenco su due colonne dei sette pezzi che, incollati insieme, oggi approssimano un design system: libreria di primitive (shadcn/ui), livello di token (configurazione Tailwind), test di accessibilità (separati), documentazione dei pattern (CLAUDE.md), visualizzazione (Storybook), libreria per il movimento (separata), memoria delle mani (lo sviluppatore). In fondo: 7 cicli di aggiornamento · 7 modi di restare indietro.",
    caption:
      "Sette pezzi, sette cicli di aggiornamento. È nelle fessure tra un pezzo e l’altro che l’IA compone in modo incoerente.",
  },
  "p-49":
    "Il sistema che costruirei li unificherebbe in un’unica fonte di verità che sia le persone sia gli assistenti IA possano leggere e rispettare:",
  "list-1": [
    "Componenti, token e pattern in un solo pacchetto, versionati insieme",
    "Pattern di composizione espressi come tipi, così che l’IA veda il vincolo e la persona veda la dimostrazione",
    "Contratti di accessibilità codificati nei tipi dei componenti, non testati a posteriori",
    "Un livello di visualizzazione integrato, generato dalla stessa fonte dei componenti, senza uno Storybook separato che vada alla deriva",
    "Un livello che fa rispettare i pattern e intercetta «dimensione sbagliata per questo contesto» come TypeScript intercetta «tipo sbagliato per questo argomento»",
  ],
  "p-50":
    "I pezzi oggi esistono, in frammenti. Cucirli insieme è ciò che l’era dell’IA sta chiedendo. Qualcuno lo costruirà, perché il costo di non averlo si accumula con ogni prompt che aggiunge una piccola incoerenza a un prodotto che dovrebbe sembrare coerente.",
  "figure-8": {
    alt: "Anelli concentrici dai token alla visualizzazione, rilasciati insieme sotto un’unica versione.",
    description:
      "Anelli concentrici con etichette, dal centro verso l’esterno: Token (una sola fonte), Componenti, Movimento, Accessibilità, Pattern, Visualizzazione, tutti racchiusi da un arco tratteggiato con la scritta «una versione · si rilascia tutto insieme» e, sotto, un unico numero di versione.",
    caption:
      "Il sistema di cui l’era dell’IA ha bisogno. Una sola fonte di verità, una sola versione, un solo posto in cui persone e assistenti vanno entrambi a imparare che aspetto ha la coerenza in questo prodotto.",
  },
  "where-this-leaves-us": "A che punto siamo",
  "p-51":
    "Nell’era dell’IA un design system non è più un’infrastruttura facoltativa per i prodotti che vogliono sembrare coerenti. Le decisioni di composizione avvengono comunque, che il sistema le codifichi o no; la questione è se avvengono con dei vincoli o andando alla deriva.",
  "p-52":
    "Le librerie di componenti hanno risolto un problema reale nell’era in cui a comporre era lo sviluppatore. Quell’era è cambiata sotto i nostri piedi, e le librerie non hanno tenuto il passo. La disciplina di transizione (pattern di composizione espliciti in posti che l’IA leggerà, la coerenza trattata come un contratto e non come una speranza, la distinzione tra le superfici in cui la coerenza aiuta e quelle in cui fa danni) è il lavoro che serve a fare da ponte finché il settore non produrrà un sistema che colmi il divario.",
  "p-53":
    "Quello che ho costruito per olllo era il meglio che potessi rilasciare da solo nel tempo che avevo. Quello che ho imparato costruendolo è la metà più interessante di questo caso di studio, e la parte che porterei in qualsiasi cosa costruirò dopo.",
} satisfies typeof En.designSystemAcrossWebAndNative;
