import type * as En from "../en/work-free-to-paid-experiments";

// The Italian text of the free-to-paid study. A machine translation of the English file of the
// same name, labelled as such on the site.
export const freeToPaidExperiments = {
  "the-problem": "Il problema",
  "p-1":
    "I clienti del piano gratuito non passavano a un piano a pagamento, nemmeno quando raggiungevano i limiti del piano. Probabilmente non sapevano che cosa si perdevano. Le funzioni presenti solo nei piani a pagamento non erano indicate come tali né nel prodotto né sul sito di marketing.",
  "p-2":
    "Questo mi ha dato due idee da mettere alla prova. Mostrare alle persone quanto erano vicine ai loro limiti, oppure mostrare che cosa aggiunge un piano a pagamento.",
  "the-one-i-pulled": "Quello che ho ritirato",
  "p-3":
    "Le barre di utilizzo mostravano i profili, le email e gli SMS di un piano gratuito rispetto ai loro limiti. Ogni barra era blu sotto il 75% di utilizzo, gialla dal 75% e rossa dal 95% in su. L’esperimento è partito il 21 agosto 2024.",
  "p-4":
    "La prima lettura dei dati era brutta. L’effetto sulla conversione a 7 giorni mostrava una tendenza negativa. L’effetto sull’attivazione era negativo in modo statisticamente significativo. L’attivazione indica quante persone hanno completato la configurazione e inviato un numero stabilito di campagne entro 7 giorni dall’iscrizione.",
  "p-5":
    "Ho deciso io di chiuderlo in anticipo, insieme al team di prodotto e a Product Analytics. È finito il 6 settembre e non è stato rilasciato a tutti. Una lettura a durata completa sarebbe stata più pulita. Avrebbe anche tenuto davanti ai clienti una modifica che stava abbassando l’attivazione, così ho rinunciato alla lettura pulita.",
  "the-one-that-worked": "Quello che ha funzionato",
  "p-6":
    "La seconda idea era una scheda che elencava ciò che aggiunge un piano a pagamento: limiti più alti, Klaviyo AI, niente marchio Klaviyo e assistenza via email e chat. Sotto l’elenco c’era un pulsante «Esegui l’upgrade ora». È partita il 1° luglio 2024, un mese prima del previsto.",
  "p-7":
    "Per i nuovi account, la conversione entro 7 giorni dall’iscrizione è passata dal 3,95% al 4,50%, secondo i dati al 7 agosto 2024.",
  "what-the-lift-cost": "Il costo dell’incremento",
  "p-8":
    "La scheda portava più account al checkout, e il completamento del checkout è calato del 14% in termini relativi. Per via del suo effetto sull’attivazione, Product Analytics ha sconsigliato di rilasciarla così com’era. Abbiamo ristretto il rilascio agli account gratuiti con 250 o più profili, ed è uscita il 21 agosto.",
  "p-9":
    "L’incremento ha anche dei limiti. Riguarda la conversione a 7 giorni dei nuovi account. In una lettura successiva, la differenza a 28 giorni su account nuovi ed esistenti insieme era di 0,21 punti percentuali, e non era statisticamente significativa.",
  "what-i-decided": "Cosa ho deciso",
  "p-10":
    "<strong>Due test piccoli invece di uno grande.</strong> Un solo test con tre gruppi avrebbe risposto a più domande in una volta. Due test, ciascuno confrontato con un gruppo senza modifiche, sono usciti prima.",
  "p-11":
    "<strong>Chiudere in anticipo un test che perde.</strong> Un esperimento gira su clienti reali. Una volta chiaro il danno, non valeva la pena continuare per avere un grafico più ordinato.",
  "what-happened-next": "Cosa è successo dopo",
  "p-12":
    "I dati hanno mostrato qualcosa che non avevamo previsto. Le persone cliccavano sull’elenco delle funzioni a pagamento nella scheda, anche se lì niente era un link. Il nostro test successivo avrebbe dovuto aggiungere una finestra con una descrizione più dettagliata di quelle funzioni.",
  "p-13": "Ho scritto i PRD per tre esperimenti successivi. A ottobre 2024 nessuno era partito.",
  "what-i-would-do-next-time": "Cosa farei la prossima volta",
  "p-14":
    "Decidere prima del lancio quale numero ferma un test, e a quale livello. Il test ritirato mi ha insegnato più di quello vincente. La parte difficile è leggere un esperimento con onestà già la prima volta, compresi i numeri che danno torto al proprio design.",
} satisfies typeof En.freeToPaidExperiments;
