import type * as En from "../en/work-design-quality-at-scale";

// The Italian text of the design quality study. A machine translation of the English file of the
// same name, labelled as such on the site.
export const designQualityAtScale = {
  "the-problem": "Il problema",
  "p-1":
    "Prima del 2023 era un manager a decidere se un design venisse sottoposto a revisione. Le revisioni avvenivano davanti a un’ampia platea di leader del design, e il feedback restava in superficie.",
  "p-2":
    "Con una dozzina di persone la qualità può vivere nelle abitudini dei singoli designer. Con 80 no. Qualcuno deve costruirla come un sistema, e il sistema deve mantenere uno standard senza diventare un collo di bottiglia né perdere la fiducia dei designer.",
  "what-i-decided": "Cosa ho deciso",
  "p-3":
    "Ho trattato la revisione come un prodotto e ne ho rilasciate tre versioni in circa 18 mesi.",
  "table-1": {
    caption: "Cosa ho deciso",
    header: ["Versione", "Come funzionava", "Cosa abbiamo imparato"],
    rows: [
      [
        "Revisione asincrona, prima metà del 2023",
        "Tutto il lavoro di design veniva verificato rispetto alle linee guida prima di arrivare all’ingegneria",
        "I designer non potevano fare domande al revisore, e il feedback arrivava spesso troppo tardi per poterne tenere conto",
      ],
      [
        "Verifica prima della consegna, 2024",
        "I designer e i loro manager erano responsabili della qualità. Gli ingegneri controllavano ogni consegna in cerca di problemi di implementazione e debito tecnico",
        "I designer hanno letto il modulo come una mancanza di fiducia. Ha dato più lavoro ai manager",
      ],
      [
        "Due revisioni, settembre 2024",
        "Una revisione iniziale per ogni progetto, poi una revisione dal vivo obbligatoria prima della consegna",
        "Una sola persona che decideva era più facile da raggiungere, e i designer trovavano il feedback più coerente e più approfondito",
      ],
    ],
  },
  "p-4":
    "<strong>Mandare in pensione il mio stesso processo.</strong> La revisione asincrona era mia. Andava più a fondo di ciò che c’era prima e aveva appianato le prime tensioni con l’ingegneria. L’ho sostituita lo stesso, e questo ha significato chiedere all’organizzazione di cambiare abitudini due volte in un anno.",
  "p-5":
    "<strong>Mantenere lo standard e cambiare il modo in cui si applica.</strong> Avevo scritto una checklist di design di 81 voci in 17 sezioni. Fissava un obiettivo: almeno il 90% di un design costruito con il design system. I designer dicevano che la checklist e il processo sembravano lunghi. La checklist è diventata una guida da usare durante tutto il lavoro, mentre prima era un controllo da superare alla fine.",
  "p-6":
    "<strong>Mantenere un solo responsabile.</strong> Con quelle dimensioni avrei potuto delegare la revisione. Ho tenuto per me la decisione finale, perché uno standard senza un unico responsabile va alla deriva. È stato utile per i tempi e la disponibilità, dato che c’era una sola persona a cui rivolgersi. I designer trovavano il feedback più coerente e più approfondito. Potevo dire quali punti non erano negoziabili e quali spettava al team risolvere.",
  "what-a-good-handoff-looked-like": "Com’era una buona consegna",
  "p-7":
    "Le regole sono più facili da seguire quando le si vede applicate. Tra il 25 maggio e il 3 giugno 2024 ho costruito un modello Figma per la consegna che mostrava com’è fatto un lavoro eccellente, con la localizzazione integrata in ogni consegna.",
  "p-8":
    "Ho scritto anche le regole per gli annunci dentro il prodotto: quale pattern usare, con quale frequenza può comparire e chi lo approva. Sono state adottate così com’erano.",
  "the-result": "Il risultato",
  "p-9":
    "La terza versione ha reso obbligatoria la revisione all’inizio e alla fine di ogni progetto. Nella seconda metà del 2024 ho revisionato e approvato più di 160 design. La checklist è rimasta in uso anche dopo aver smesso di essere un controllo da superare.",
  "p-10":
    "I team avevano la risposta nella revisione stessa. Se un design richiedeva altro lavoro, di solito tornavano entro qualche giorno, o dopo circa una settimana per i lavori complessi, per un controllo informale. A quel punto potevano andare avanti con sicurezza.",
  "p-11":
    "Le prove che sia servito sono soprattutto ciò che le persone mi hanno detto. Prodotto, design e ingegneria si sentivano più supportati e avevano un percorso chiaro per riuscire. I manager avevano le idee più chiare su come guidare i designer quando esaminavano il lavoro in corso nei loro 1:1.",
  "p-12":
    "Ecco che cosa questo non dimostra. Non esiste una misura della qualità del design prima e dopo, e il numero di revisioni non dice affatto se il prodotto sia migliorato.",
  "what-i-would-do-next-time": "Cosa farei la prossima volta",
  "p-13":
    "Misurare la qualità prima di cambiare il processo, così dopo c’è qualcosa con cui fare il confronto. Le resistenze mi hanno anche insegnato a separare uno standard dal modo in cui lo si applica. Le persone hanno contestato un modulo. Lo standard è sopravvissuto.",
} satisfies typeof En.designQualityAtScale;
