import type * as En from "../en/work-ascent-design-system";

// The Italian text of the Ascent design system study. A machine translation of the English file of
// the same name, labelled as such on the site.
export const ascentDesignSystem = {
  "the-problem": "Il problema",
  "p-1":
    "Nel 2021 il prodotto girava su due framework front-end, senza un ambiente di QA e senza versionamento. Il vecchio kit Figma non corrispondeva ai componenti React, così gli ingegneri sovrascrivevano i componenti per farli combaciare con i design. Altre 93 pagine legacy dovevano ancora essere ricostruite in React.",
  "p-2":
    "Il codice era il problema minore. I team di prodotto temevano che le modifiche al design system spostassero le loro metriche, quindi non volevano che le loro aree venissero modernizzate. Ho fatto un giro di ascolto, sono tornato con 84 osservazioni e ho portato la valutazione e la strategia al CEO. Il lavoro da fare era cambiare il modo in cui un’organizzazione costruisce, e la libreria di componenti ne era una parte.",
  "what-i-decided": "Cosa ho deciso",
  "p-3":
    "<strong>Prima gli elementi dei form.</strong> Pulsanti, campi di input e select erano incoerenti sia nel design sia nell’ingegneria. Cominciare da lì significava aspettare di più per un risultato visibile.",
  "p-4":
    "<strong>Finire la migrazione prima del redesign.</strong> Il mio team si è fatto carico di 54 delle circa 90 pagine legacy, in aree di prodotto di cui nessun team di design era responsabile. Ho rimandato i design sprint pensati per modernizzare l’aspetto del prodotto, perché la migrazione incompiuta bloccava il rebranding.",
  "p-5":
    "<strong>No a un sito di documentazione su misura.</strong> Ad agosto 2022 solo dall’1% all’8% del team di design aveva mai consultato le linee guida nel nostro wiki. Era stato proposto un sito costruito su misura, e io ne avevo fissato in anticipo i criteri: fattibile, scalabile e in linea con la strategia. A gennaio 2023 aveva un’approvazione su sei, così l’ho annullato. Al suo posto ho costruito il sito su Zeroheight, con una prima versione in una settimana e il sito completo in due. Abbiamo rinunciato a un sito su misura. Quello che l’ha sostituito era ancora in uso dopo la mia uscita.",
  "how-i-counted": "Come ho contato",
  "p-6":
    "L’adozione è facile da fissare come obiettivo e difficile da contare. In due anni l’ho contata in diversi modi, e ogni conteggio era parziale.",
  "table-1": {
    caption: "Come ho contato",
    header: ["Conteggio", "Quando", "Cosa copriva", "Cosa mostrava"],
    rows: [
      [
        "Audit di preparazione",
        "Febbraio 2023",
        "Componenti su 90 pagine",
        "Il 20% veniva dal sistema",
      ],
      [
        "Componenti di form",
        "Luglio 2023",
        "Circa 2.700 componenti di form legacy",
        "2.203 sostituiti, cioè l’81%",
      ],
      [
        "Board dell’audit",
        "Dicembre 2023",
        "Ogni schermata sottoposta ad audit in nove aree di prodotto",
        "Dove si trovavano ancora i vecchi componenti",
      ],
    ],
  },
  "p-7":
    "Queste righe non si possono leggere come una tendenza. Coprono cose diverse e contano in modi diversi. Per questo l’81% è sempre accompagnato dal suo denominatore: è una quota dei componenti di form e non dice nulla sul resto del prodotto. Nessun conteggio ha coperto l’intero prodotto, e nessuno ha raggiunto il 90%.",
  "the-result": "Il risultato",
  "p-8":
    "Ad aprile 2024 il sistema aveva più di 50 componenti nuovi. A luglio 2023 aveva 379 pagine di linee guida. Nel 2024 ho costruito io stesso una libreria di circa 1.000 design token. I team che ci lavoravano sono arrivati a 17 assunzioni, mentre l’organizzazione di design passava da 12 a 80 persone.",
  "p-9":
    "Gli strumenti hanno preso piede. Nel 2023 il nostro plugin per Figma è diventato obbligatorio per i mockup finali. In un sondaggio di gennaio 2024, 14 delle 20 persone che lo usavano lo facevano ogni giorno.",
  "p-10":
    "Altre cose sono rimaste indietro. Le tabelle di dati legacy sono rimaste in uso per quasi due anni dopo che le avevamo deprecate, e questo ha bloccato un aggiornamento di React. Quando me ne sono andato, a gennaio 2025, le modalità chiara e scura erano arrivate nel prodotto solo dietro un flag interno.",
  "p-11":
    "Si può vedere la stessa idea all’opera su questo sito. Basta attivare «Ispeziona» in «Configura», e un componente dichiara il proprio nome e i token che usa. Basta cambiare tema, e quei token cambiano insieme.",
  "what-i-would-do-next-time": "Cosa farei la prossima volta",
  "p-12":
    "Definire l’adozione una volta sola, prima di fissare un obiettivo, e misurarla nello stesso modo in tutto il prodotto, a scadenze regolari. E partire dalla paura. I team temevano che un componente modificato o una schermata leggermente ritoccata spostassero le loro metriche. Chiederei ai leader del design e del prodotto di aiutare le loro persone a superare quella paura fin dal primo giorno. Ha frenato il sistema molto più di quanto l’abbia frenato la libreria di componenti.",
} satisfies typeof En.ascentDesignSystem;
