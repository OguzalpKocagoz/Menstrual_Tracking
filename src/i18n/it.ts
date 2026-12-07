import type { Messages } from "./tr";

/** Italiano. Yapı `tr.ts` ile birebir aynı olmak zorunda (bkz. `Messages`). */

const plural = (n: number, one: string, other: string) => `${n} ${n === 1 ? one : other}`;
const MONTHS = [
  "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
  "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre",
];
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const it: Messages = {
  common: {
    appName: "Döngüm",
    cancel: "Annulla",
    yes: "Sì",
    delete: "Elimina",
    save: "Salva",
    saved: "Salvato.",
    retry: "Riprova",
    edit: "Modifica",
    days: (n) => plural(n, "giorno", "giorni"),
  },

  dates: {
    months: MONTHS,
    weekdaysShort: ["lun", "mar", "mer", "gio", "ven", "sab", "dom"],
    long: (day, month, year) => `${day} ${month} ${year}`,
    short: (day, month) => `${day} ${month.slice(0, 3)}`,
    monthYear: (month, year) => `${capitalize(month)} ${year}`,
    time: (hour) => `${String(hour).padStart(2, "0")}:00`,
    relative: (days) => {
      if (days === 0) return "oggi";
      if (days === 1) return "domani";
      if (days === -1) return "ieri";
      if (days > 1) return `tra ${plural(days, "giorno", "giorni")}`;
      return `${plural(Math.abs(days), "giorno", "giorni")} fa`;
    },
  },

  errors: {
    unexpected: "Qualcosa è andato storto.",
    loadFailed: "Impossibile caricare i tuoi dati.",
    saveFailed: "Impossibile salvare.",
    invalidDate: "Data non valida.",
    cycleNotFound: "Ciclo non trovato.",
    noCycleToEnd: "Non c’è nessun ciclo da terminare.",
    futureStart: "Il ciclo mestruale non può iniziare in una data futura.",
    endBeforeStart: "Le mestruazioni non possono finire prima di iniziare.",
    periodTooLong: (max) => `Le mestruazioni non possono durare più di ${max} giorni.`,
    invalidFlow: "Intensità del flusso non valida.",
    invalidMood: "Umore non valido.",
    temperatureRange: "La temperatura deve essere compresa tra 34 e 43 °C.",
    invalidBackup: "Questo file non è un backup valido di Döngüm o è danneggiato. I tuoi dati non sono stati modificati.",
    periodOverlap: "Queste date si sovrappongono a delle mestruazioni già registrate.",
    tooSoon: "Un nuovo ciclo può iniziare almeno 15 giorni dopo l'inizio del precedente. Se il sanguinamento continua, sposta qui l'ultimo giorno del ciclo precedente.",
    lengthRange: (field, min, max) =>
      `${field === "cycleLength" ? "La durata del ciclo" : "La durata delle mestruazioni"} deve essere compresa tra ${min} e ${max} giorni.`,
  },

  labels: {
    flow: {
      spotting: "Spotting",
      light: "Leggero",
      medium: "Medio",
      heavy: "Abbondante",
    },
    mood: {
      great: "Benissimo",
      good: "Bene",
      neutral: "Così così",
      low: "Giù di morale",
      irritable: "Irritabile",
      anxious: "Ansiosa",
    },
    symptom: {
      cramps: "Crampi",
      headache: "Mal di testa",
      bloating: "Gonfiore",
      backache: "Mal di schiena",
      tender_breasts: "Seno dolorante",
      acne: "Acne",
      fatigue: "Stanchezza",
      nausea: "Nausea",
      insomnia: "Insonnia",
      cravings: "Voglie",
    },
    phase: {
      menstrual: "Mestruazioni",
      follicular: "Fase follicolare",
      ovulation: "Ovulazione",
      luteal: "Fase luteale",
    },
    phaseAlias: {
      menstrual: "Ciclo",
      follicular: null,
      ovulation: null,
      luteal: null,
    },
    fertility: {
      peak: "Massima",
      high: "Alta",
      medium: "Media",
      low: "Bassa",
      none: "Molto bassa",
    },
    confidence: {
      high: "Alta",
      medium: "Media",
      low: "Bassa",
    },
    theme: {
      rose: "Rosa",
      bloom: "Lavanda",
      ocean: "Oceano",
      forest: "Foresta",
      aurora: "Aurora",
    },
  },

  tabs: {
    today: "Oggi",
    calendar: "Calendario",
    fertility: "Fertilità",
    stats: "Statistiche",
    settings: "Impostazioni",
    day: "Giorno",
  },

  disclaimer:
    "Döngüm serve solo per il monitoraggio personale e non sostituisce consigli, diagnosi o cure " +
    "mediche. Le previsioni sono stime basate sui tuoi dati passati e non devono essere usate come metodo " +
    "contraccettivo. Parla con un medico delle decisioni che riguardano la tua salute.",

  contraception:
    "È una stima; il giorno reale dell’ovulazione cambia da un ciclo all’altro. Non usarla come contraccezione.",

  insights: {
    title: "Osservazioni sul ciclo",
    intro: "I tuoi dati recenti sono stati confrontati con intervalli clinici pubblicati. Non è una diagnosi.",
    noRecentPeriod: {
      title: "Nessuna mestruazione registrata da tempo",
      body: (days) =>
        `Sono passati ${days} giorni dall’inizio delle tue ultime mestruazioni. Tre mesi senza mestruazioni sono una delle situazioni che le linee guida consigliano di far controllare.`,
    },
    irregular: {
      title: "La durata del tuo ciclo varia molto",
      body: (shortest, longest, cycles) =>
        `Negli ultimi ${cycles} cicli, il più breve è durato ${shortest} giorni e il più lungo ${longest} (${longest - shortest} giorni di differenza). Negli adulti questa differenza di solito resta entro 7–9 giorni.`,
    },
    frequent: {
      title: "Alcuni dei tuoi cicli sono brevi",
      body: (count, cycles) =>
        `${count} dei tuoi ultimi ${cycles} cicli sono durati meno di 24 giorni. Negli adulti un ciclo dura di solito 24–38 giorni.`,
    },
    infrequent: {
      title: "Alcuni dei tuoi cicli sono lunghi",
      body: (count, cycles) =>
        `${count} dei tuoi ultimi ${cycles} cicli sono durati più di 38 giorni. Negli adulti un ciclo dura di solito 24–38 giorni.`,
    },
    prolongedBleeding: {
      title: "A volte il sanguinamento dura a lungo",
      body: (count, periods) =>
        `In ${count} delle tue ultime ${periods} mestruazioni, il sanguinamento è durato più di 8 giorni. Di solito non dura più di 8 giorni.`,
    },
    sourceFigo: "Fonte: FIGO 2018, parametri mestruali normali negli adulti",
    sourceAcog: "Fonte: ACOG Committee Opinion n. 651",
    advice:
      "Se i tuoi dati sono corretti, ti consigliamo di parlarne con un medico. Se hai dimenticato di registrare delle mestruazioni o hai inserito una data sbagliata, questa osservazione potrebbe essere errata: controlla prima i tuoi dati.",
    howDecided: "Intervalli e fonti",
  },

  method: {
    title: "Come viene calcolata la previsione?",
    methodTitle: "Metodo",
    steps: [
      "Prossime mestruazioni: la mediana dei tuoi ultimi 6 cicli viene aggiunta all’inizio delle ultime mestruazioni. La mediana risente meno della media di un singolo ciclo insolito.",
      "Intervallo: una deviazione standard dei tuoi cicli recenti (almeno 1, al massimo 10 giorni). Circa due terzi dei cicli rientrano in questo intervallo.",
      "Ovulazione: si contano 14 giorni a ritroso dalle prossime mestruazioni. La fase prima delle mestruazioni (fase luteale) è abbastanza costante da persona a persona.",
      "Finestra fertile: da 5 giorni prima a 1 giorno dopo l’ovulazione. Gli spermatozoi possono sopravvivere fino a 5 giorni.",
      "Intervalli inferiori a 15 o superiori a 60 giorni sono considerati errori di registrazione ed esclusi.",
    ],
    yourDataTitle: "I tuoi dati",
    cyclesUsed: "Cicli usati",
    median: "Ciclo mediano",
    range: "Più breve – più lungo",
    variation: "Deviazione standard",
    confidence: "Affidabilità",
    noData: "Nessuna durata del ciclo misurata finora; si assume un ciclo medio di 28 giorni.",
    accuracyTitle: "Precisione delle previsioni passate",
    accuracyBody: (count, error) => `Le tue ultime ${count} previsioni hanno sbagliato in media di ${error} giorni.`,
    biasLate: (days) => `Di solito le mestruazioni arrivano ${days} giorni dopo la previsione.`,
    biasEarly: (days) => `Di solito le mestruazioni arrivano ${days} giorni prima della previsione.`,
    accuracyNone:
      "Non ci sono ancora abbastanza previsioni da misurare. Quando registri l’inizio delle mestruazioni, la previsione mostrata quel giorno viene salvata e confrontata con la data reale.",
    limitsTitle: "Limiti",
    limitsBody:
      "È un metodo del calendario: considera solo la durata dei cicli passati. Non può tenere conto di stress, malattie, farmaci, contraccettivi o allattamento. Il giorno dell’ovulazione è una stima, non una misurazione, e non deve essere usato come contraccezione.",
    thresholdsTitle: "Intervalli usati per le osservazioni",
    thresholdsBody:
      "Negli adulti un ciclo normale dura 24–38 giorni, la differenza tra il ciclo più breve e quello più lungo è di 7–9 giorni a seconda dell’età e il sanguinamento dura al massimo 8 giorni (FIGO 2018). Nelle adolescenti i cicli possono andare da 21 a 45 giorni (ACOG). Poiché non conosciamo la tua età, le osservazioni usano i limiti più ampi, aspettano almeno 3 cicli e non segnalano mai un singolo ciclo insolito.",
    sourcesTitle: "Fonti",
  },

  partner: {
    title: "Partner",
    unavailable: "La condivisione con il partner arriverà presto.",
    intro:
      "Condividi il tuo ciclo con il partner: vedrà il giorno del ciclo, l’intervallo delle prossime mestruazioni e la tua finestra fertile in Döngüm, sul suo telefono.",
    privacyTitle: "Privacy",
    privacyBody:
      "Il riepilogo condiviso viene crittografato sul tuo telefono; la chiave è solo nel codice di invito. Il nostro server non può leggere i tuoi dati. Note, temperatura e flusso non vengono mai condivisi. Puoi scollegarti quando vuoi.",
    ownerTitle: "Condividi il tuo ciclo",
    invite: "Invita il partner",
    waiting: "In attesa che il partner accetti l’invito.",
    connected: "Il partner è collegato. Il tuo riepilogo si aggiorna automaticamente.",
    statusUnknown: "Impossibile verificare la connessione in questo momento.",
    sendInvite: "Invia il codice di invito",
    inviteMessage: (code) =>
      `Vorrei condividere il mio ciclo con te in Döngüm. Nell’app vai su Impostazioni → Partner → "Ho un codice di invito" e incolla questo codice:\n\n${code}`,
    inviteHint:
      "Invia il codice solo al tuo partner: chiunque lo abbia può vedere il tuo riepilogo. Creando un nuovo invito il codice precedente non sarà più valido.",
    newInvite: "Crea un nuovo codice",
    shareMood: "Condividi anche umore e sintomi di oggi",
    stop: "Interrompi la condivisione",
    stopTitle: "Interrompere la condivisione?",
    stopBody: "Il partner non vedrà più il tuo ciclo e il riepilogo crittografato sul server verrà eliminato.",
    followTitle: "Il ciclo della tua partner",
    joinPrompt: "Se la tua partner ti ha inviato un codice di invito, incollalo qui.",
    codeLabel: "Codice di invito",
    join: "Collegati",
    leave: "Scollegati",
    leaveTitle: "Scollegarsi?",
    leaveBody: "Non vedrai più il ciclo della tua partner. Per ricollegarti servirà un nuovo codice.",
    noSnapshot: "La tua partner non ha ancora condiviso un riepilogo.",
    unreadable: "Questo riepilogo proviene da una versione più recente; aggiorna l’app per vederlo.",
    updated: (date) => `Ultimo aggiornamento: ${date}`,
    cycleDay: (n) => `Giorno ${n} del ciclo`,
    onPeriod: "Ha le mestruazioni ora",
    nextPeriod: "Prossime mestruazioni",
    fertile: "Finestra fertile",
    ovulation: "Ovulazione prevista: ",
    mood: "Umore di oggi: ",
    symptoms: "Sintomi di oggi: ",
    serverTitle: "I miei dati sul server",
    serverBody:
      "Per la condivisione il server conserva solo un ID anonimo del dispositivo e il riepilogo crittografato; nessun nome, e-mail o dato sanitario leggibile.",
    deleteServer: "Elimina i miei dati dal server",
    deleteServerTitle: "Eliminare i tuoi dati dal server?",
    deleteServerBody:
      "Condivisioni e collegamenti terminano e i dati crittografati sul server vengono eliminati definitivamente. I dati sul tuo telefono non vengono toccati.",
    todayTitle: "La tua partner",
    settingsHint: "Condividi il tuo ciclo con il partner con crittografia end-to-end, oppure segui il ciclo della tua partner.",
    open: "Impostazioni partner",
    errors: {
      notConfigured: "La condivisione con il partner arriverà presto.",
      network: "Impossibile raggiungere il server. Controlla la connessione a internet.",
      invalidInvite: "Questo codice di invito non è valido o non è più utilizzabile.",
      alreadyJoined: "Un altro telefono ha già usato questo invito. Chiedi un nuovo codice.",
      ownInvite: "Non puoi collegarti al tuo stesso invito.",
      gone: "Questa condivisione non esiste più.",
      unauthorized: "Impossibile rinnovare la sessione. Riprova più tardi.",
      rateLimited: "Troppi tentativi. Riprova tra poco.",
      unknown: "Qualcosa è andato storto. Riprova più tardi.",
    },
  },

  welcome: {
    tagline: "Segui il tuo ciclo e scopri quando arriveranno le prossime mestruazioni.",
    localData:
      "I tuoi dati sono salvati solo su questo telefono. Non serve un account e i tuoi dati non vengono mai inviati a un server.",
    understood: "Ho letto e compreso.",
    start: "Inizia",
  },

  ring: {
    cycleDay: (n) => `Giorno ${n}`,
  },

  phaseStrip: {
    day: (n) => `Giorno ${n}`,
    range: (from, to) => `Giorni ${from}–${to}`,
  },

  today: {
    endedToday: "Le mestruazioni sono finite oggi",
    onPeriod: "Hai le mestruazioni",
    noData: "Nessun dato ancora",
    noDataHint: "Registra le tue prime mestruazioni",
    daysUntil: (n) => (n === 1 ? "Manca 1 giorno alle mestruazioni" : `Mancano ${n} giorni alle mestruazioni`),
    dueToday: "Le mestruazioni sono previste per oggi",
    late: (n) => `Le mestruazioni sono in ritardo di ${plural(n, "giorno", "giorni")}`,
    endMarkedToday: "Hai segnato oggi come ultimo giorno.",
    undo: "Annulla",
    stillBleedingHint: "Sanguini ancora? Puoi spostare l'ultimo giorno a oggi.",
    periodEnded: "Le mestruazioni sono finite",
    periodStarted: "Le mestruazioni sono iniziate",
    nextPeriod: "Prossime mestruazioni",
    estimateNote: "Stima: la precisione migliora man mano che registri più cicli.",
    mostLikely: (date) => `Più probabile: ${date}`,
    confidenceLine: (level, cycles, spread) =>
      `Affidabilità: ${level} · basata su ${plural(cycles, "ciclo", "cicli")}, ±${plural(spread, "giorno", "giorni")}`,
    variableNote: "I tuoi cicli variano molto, quindi l’intervallo è ampio e la previsione meno affidabile.",
    howCalculated: "Come viene calcolato?",
    insightsTeaser: (count) =>
      count === 1
        ? "I tuoi dati mostrano 1 osservazione da guardare."
        : `I tuoi dati mostrano ${count} osservazioni da guardare.`,
    seeInsights: "Vedi le osservazioni",
    phases: "Fasi del ciclo",
    todayLog: "Oggi",
    flowLine: (value) => `Flusso: ${value}`,
    moodLine: (value) => `Umore: ${value}`,
    symptomsLine: (value) => `Sintomi: ${value}`,
    temperatureLine: (value) => `Temperatura basale: ${value} °C`,
    noLog: "Niente registrato oggi.",
    addLog: "Aggiungi",
    addPastHint: "Aggiungendo le mestruazioni passate le previsioni diventano subito più precise.",
  },

  calendar: {
    previousMonth: "Mese precedente",
    nextMonth: "Mese successivo",
    legendPeriod: "Mestruazioni (registrate)",
    legendPredicted: "Mestruazioni previste",
    legendFertile: "Finestra fertile",
    legendOvulation: "Ovulazione prevista",
    tapHint: "Tocca un giorno per aggiungere dati.",
  },

  fertility: {
    needPeriod: "Registra prima l’inizio delle mestruazioni per prevedere la tua finestra fertile.",
    window: "Finestra fertile",
    opensIn: (days) =>
      days === 1 ? "La finestra si apre domani." : `La finestra si apre tra ${plural(days, "giorno", "giorni")}.`,
    inWindow: "Ora sei nella tua finestra fertile.",
    passed: "La finestra di questo ciclo è passata.",
    ovulation: "Ovulazione prevista: ",
    estimateNote: "Stima: non ci sono ancora abbastanza dati.",
    byDay: "Probabilità per giorno",
    ovulationTag: " · ovulazione",
    todayTag: " · oggi",
  },

  stats: {
    cycle: "Ciclo",
    average: "Ciclo medio",
    median: "Ciclo mediano",
    shortest: "Più breve",
    longest: "Più lungo",
    averagePeriod: "Durata media delle mestruazioni",
    regularity: "Regolarità",
    notYet: "Non ancora noto",
    regular: (variation) => `Regolare (±${plural(variation, "giorno", "giorni")})`,
    variable: (variation) => `Irregolare (±${plural(variation, "giorno", "giorni")})`,
    counted: "Cicli contati",
    estimateNote: "* Stima: i valori reali compaiono dopo aver registrato almeno due inizi di mestruazioni.",
    history: "Storico dei cicli",
    noHistory: "Nessun ciclo registrato.",
    cycleLength: (n) => `Ciclo di ${n} giorni`,
    ongoing: "In corso",
    bleeding: (n) => `${plural(n, "giorno", "giorni")} di sanguinamento`,
    noEnd: "fine non segnata",
    longPressHint: "Tieni premuto un ciclo per eliminarlo.",
    deleteTitle: "Elimina ciclo",
    deleteBody: (date) => `Eliminare il ciclo iniziato il ${date}? L’operazione non può essere annullata.`,
  },

  day: {
    period: "Mestruazioni",
    futureNote: "Le mestruazioni non possono iniziare in una data futura.",
    endedThisDay: "Il sanguinamento è segnato come terminato in questo giorno.",
    endHere: "Imposta come ultimo giorno",
    startHere: "Le mestruazioni sono iniziate questo giorno",
    deleteStart: "Elimina l’inizio delle mestruazioni di questo giorno",
    deletePeriod: "Elimina queste mestruazioni",
    deleteTitle: "Elimina ciclo",
    deleteBody: "Eliminare l’inizio delle mestruazioni registrato in questo giorno?",
    flow: "Flusso",
    mood: "Umore",
    symptoms: "Sintomi",
    temperature: "Temperatura basale (°C)",
    temperaturePlaceholder: "36,6",
    note: "Nota",
  },

  settings: {
    theme: "Tema",
    themeA11y: (name) => `Tema ${name}`,
    language: "Lingua",
    languageAuto: "Automatica",
    languageAutoHint: "In automatico viene usata la lingua del telefono.",
    directionTitle: "Riapri l’app",
    directionBody:
      "La direzione del layout (da destra a sinistra / da sinistra a destra) cambierà dopo aver chiuso e riaperto l’app.",
    insights: "Osservazioni sul ciclo",
    insightsToggle: "Mostra le osservazioni",
    insightsHint:
      "Se i tuoi dati escono dagli intervalli clinici, vedrai una nota nelle schermate Oggi e Statistiche. Non vengono inviate notifiche.",
    lengths: "Durate predefinite",
    lengthsHint: "Lascia vuoto per calcolarle dai tuoi dati.",
    cycleLength: "Durata del ciclo (giorni)",
    periodLength: "Durata delle mestruazioni (giorni)",
    privacy: "Privacy",
    appLock: "Blocco app",
    appLockHint: "Il blocco del telefono (impronta, volto o PIN) viene richiesto quando apri l’app o ci torni.",
    noDeviceLock: "Prima imposta un blocco schermo (PIN, sequenza o impronta) nelle impostazioni del telefono.",
    lockPromptOn: "Attiva il blocco app",
    lockPromptOff: "Disattiva il blocco app",
    lockFailed: "Impossibile modificare il blocco app.",
    adPrivacy: "Scelte sulla privacy degli annunci",
    reminders: "Promemoria",
    beforePeriod: "Prima dell’inizio delle mestruazioni",
    off: "No",
    fertileStart: "All’inizio della finestra fertile",
    remindersHint:
      "I promemoria possono comparire nella schermata di blocco. Se non vuoi che altri li vedano, nascondi il testo: così non menzionano mai mestruazioni o fertilità.",
    discreet: "Nascondi il testo dei promemoria",
    reminderTime: "Orario del promemoria",
    reminderTimeFree: (time) => `Fisso alle ${time} nella versione gratuita.`,
    pill: "Promemoria giornaliero della pillola",
    pillHint: "Ogni giorno, all’orario scelto, arriva una notifica neutra.",
    pillTime: "Orario della pillola",
    premiumLocked: "Questa funzione fa parte di Premium.",
    premiumTitle: "Premium",
    premiumActive: "Premium è attivo. Grazie!",
    premiumHint: "Senza pubblicità, condivisione con il partner, temi extra e promemoria avanzati.",
    premiumCta: "Passa a Premium",
    devPremium: "Sviluppatore: prova Premium",
    permissionDenied: "Le notifiche non sono consentite. Consentile per Döngüm nelle impostazioni del telefono.",
    data: "I tuoi dati",
    dataHint:
      "I tuoi dati sono salvati solo su questo telefono e non vengono mai inviati a un server. Disinstallando l’app vengono eliminati; se il backup del telefono è attivo, vengono ripristinati su un nuovo telefono.",
    exportData: "Esporta i dati",
    exportHint:
      "Salva i tuoi dati in un file e invialo al tuo archivio cloud, alla tua e-mail o al nuovo telefono. Il file non è crittografato e contiene dati sanitari: conservalo in un posto sicuro.",
    exportTitle: "Backup di Döngüm",
    importData: "Ripristina da file",
    importTitle: "Ripristinare questo backup?",
    importBody: (cycles, logs) =>
      `I dati su questo telefono verranno eliminati e sostituiti con ${cycles} cicli e ${logs} registrazioni giornaliere dal file. L’operazione non può essere annullata.`,
    importConfirm: "Ripristina",
    importDone: (cycles, logs) => `Ripristinati ${cycles} cicli e ${logs} registrazioni giornaliere.`,
    deleteAll: "Elimina tutti i dati",
    deleteAllBody: "Tutti i dati dei cicli e giornalieri su questo telefono verranno eliminati definitivamente. L’operazione non può essere annullata.",
  },

  pastPeriod: {
    title: "Aggiungi mestruazioni passate",
    intro:
      "Aggiungi le mestruazioni che ricordi. Tocca il primo giorno e poi l’ultimo. Se è durata un solo giorno, tocca due volte lo stesso giorno.",
    pickStart: "Tocca il primo giorno.",
    pickEnd: "Ora tocca l’ultimo giorno.",
    save: "Salva",
    saved: "Aggiunte. Puoi aggiungerne altre se vuoi.",
    existing: "Mestruazioni registrate",
    selected: "Selezionato",
  },

  lock: {
    prompt: "Sblocca Döngüm",
    locked: "I tuoi dati sono bloccati.",
    unlock: "Sblocca",
  },

  notifications: {
    channel: "Promemoria",
    period: "Si avvicina un giorno nel tuo calendario.",
    fertile: "Oggi inizia qualcosa di nuovo nel tuo calendario.",
    pill: "È l’ora del tuo promemoria giornaliero.",
    periodSoon: (days) =>
      days === 1 ? "Manca 1 giorno alle mestruazioni (stima)." : `Mancano ${days} giorni alle mestruazioni (stima).`,
    fertileToday: "La tua finestra fertile inizia oggi (stima).",
  },

  premium: {
    title: "Döngüm Premium",
    subtitle: "Segui il tuo ciclo senza pubblicità e condividilo con il partner.",
    features: [
      { title: "Senza pubblicità", body: "Non vedrai pubblicità in nessuna schermata." },
      {
        title: "Condivisione con il partner",
        body: "Il partner segue il tuo ciclo sul suo telefono; sei tu a decidere cosa condividere. Se uno dei due ha Premium, è sbloccato per entrambi. (In arrivo)",
      },
      { title: "Temi extra", body: "Aurora e nuovi temi man mano che arrivano." },
      { title: "Promemoria avanzati", body: "Scegli l’orario dei promemoria e imposta un promemoria giornaliero della pillola." },
    ],
    monthly: "Mensile",
    yearly: "Annuale",
    bestValue: "Più conveniente",
    priceFromStore: "Prezzo indicato nello store",
    trial: "I primi 7 giorni sono gratuiti. Annulla prima della fine della prova e non ti verrà addebitato nulla.",
    subscribe: "Prova 7 giorni gratis",
    comingSoon: "Gli acquisti saranno disponibili quando l’app sarà pubblicata nello store.",
    restore: "Ripristina acquisti",
    terms:
      "L’abbonamento si rinnova automaticamente alla fine di ogni periodo finché non lo annulli. Puoi annullarlo quando vuoi nelle impostazioni degli abbonamenti dello store.",
    active: "Premium è attivo. Tutte le funzioni sono sbloccate.",
  },
};
