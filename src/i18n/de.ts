import type { Messages } from "./tr";

/** Deutsch. Yapı `tr.ts` ile birebir aynı olmak zorunda (bkz. `Messages`). */

const plural = (n: number, one: string, other: string) => `${n} ${n === 1 ? one : other}`;
const MONTHS = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];
const SHORT_MONTHS = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."];

export const de: Messages = {
  common: {
    appName: "Döngüm",
    cancel: "Abbrechen",
    yes: "Ja",
    delete: "Löschen",
    save: "Speichern",
    saved: "Gespeichert.",
    retry: "Erneut versuchen",
    edit: "Bearbeiten",
    days: (n) => plural(n, "Tag", "Tage"),
  },

  dates: {
    months: MONTHS,
    weekdaysShort: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
    long: (day, month, year) => `${day}. ${month} ${year}`,
    short: (day, month) => `${day}. ${SHORT_MONTHS[MONTHS.indexOf(month)] ?? month}`,
    monthYear: (month, year) => `${month} ${year}`,
    time: (hour) => `${String(hour).padStart(2, "0")}:00 Uhr`,
    relative: (days) => {
      if (days === 0) return "heute";
      if (days === 1) return "morgen";
      if (days === -1) return "gestern";
      if (days > 1) return `in ${plural(days, "Tag", "Tagen")}`;
      return `vor ${plural(Math.abs(days), "Tag", "Tagen")}`;
    },
  },

  errors: {
    unexpected: "Etwas ist schiefgelaufen.",
    loadFailed: "Deine Daten konnten nicht geladen werden.",
    saveFailed: "Speichern fehlgeschlagen.",
    invalidDate: "Ungültiges Datum.",
    cycleNotFound: "Zyklus nicht gefunden.",
    noCycleToEnd: "Es gibt keinen Zyklus zum Beenden.",
    futureStart: "Eine Periode kann nicht in der Zukunft beginnen.",
    endBeforeStart: "Die Periode kann nicht vor ihrem Beginn enden.",
    periodTooLong: (max) => `Eine Periode kann nicht länger als ${max} Tage dauern.`,
    invalidFlow: "Ungültige Blutungsstärke.",
    invalidMood: "Ungültige Stimmung.",
    temperatureRange: "Die Temperatur muss zwischen 34 und 43 °C liegen.",
    invalidBackup: "Diese Datei ist keine gültige Döngüm-Sicherung oder beschädigt. Deine Einträge wurden nicht verändert.",
    periodOverlap: "Diese Tage überschneiden sich mit einer anderen eingetragenen Periode.",
    tooSoon: "Eine neue Periode kann frühestens 15 Tage nach Beginn der vorherigen anfangen. Wenn die Blutung noch anhält, verschiebe stattdessen den letzten Tag der vorherigen Periode hierher.",
    lengthRange: (field, min, max) =>
      `${field === "cycleLength" ? "Die Zykluslänge" : "Die Periodenlänge"} muss zwischen ${min} und ${max} Tagen liegen.`,
  },

  labels: {
    flow: {
      spotting: "Schmierblutung",
      light: "Leicht",
      medium: "Mittel",
      heavy: "Stark",
    },
    mood: {
      great: "Super",
      good: "Gut",
      neutral: "Okay",
      low: "Niedergeschlagen",
      irritable: "Gereizt",
      anxious: "Ängstlich",
    },
    symptom: {
      cramps: "Krämpfe",
      headache: "Kopfschmerzen",
      bloating: "Blähbauch",
      backache: "Rückenschmerzen",
      tender_breasts: "Empfindliche Brüste",
      acne: "Akne",
      fatigue: "Müdigkeit",
      nausea: "Übelkeit",
      insomnia: "Schlaflosigkeit",
      cravings: "Heißhunger",
    },
    phase: {
      menstrual: "Menstruation",
      follicular: "Follikelphase",
      ovulation: "Eisprung",
      luteal: "Lutealphase",
    },
    phaseAlias: {
      menstrual: "Periode",
      follicular: null,
      ovulation: null,
      luteal: null,
    },
    fertility: {
      peak: "Am höchsten",
      high: "Hoch",
      medium: "Mittel",
      low: "Niedrig",
      none: "Sehr niedrig",
    },
    confidence: {
      high: "Hoch",
      medium: "Mittel",
      low: "Niedrig",
    },
    theme: {
      rose: "Rosé",
      bloom: "Lavendel",
      ocean: "Ozean",
      forest: "Wald",
      aurora: "Polarlicht",
    },
  },

  tabs: {
    today: "Heute",
    calendar: "Kalender",
    fertility: "Fruchtbarkeit",
    stats: "Auswertung",
    settings: "Einstellungen",
    day: "Tag",
  },

  disclaimer:
    "Döngüm dient nur der persönlichen Erfassung und ersetzt keine ärztliche Beratung, Diagnose oder " +
    "Behandlung. Vorhersagen sind Schätzungen auf Grundlage deiner bisherigen Einträge und dürfen nicht zur " +
    "Verhütung verwendet werden. Sprich mit einer Ärztin oder einem Arzt über Entscheidungen zu deiner Gesundheit.",

  contraception:
    "Dies ist eine Schätzung; der tatsächliche Tag des Eisprungs verschiebt sich von Zyklus zu Zyklus. Nicht zur Verhütung verwenden.",

  insights: {
    title: "Zyklusbeobachtungen",
    intro: "Deine letzten Einträge wurden mit veröffentlichten klinischen Bereichen verglichen. Dies ist keine Diagnose.",
    noRecentPeriod: {
      title: "Seit Langem keine Periode eingetragen",
      body: (days) =>
        `Seit dem Beginn deiner letzten Periode sind ${days} Tage vergangen. Drei Monate ohne Periode gehören zu den Situationen, die Leitlinien ärztlich abklären lassen empfehlen.`,
    },
    irregular: {
      title: "Deine Zykluslänge schwankt stark",
      body: (shortest, longest, cycles) =>
        `In deinen letzten ${cycles} Zyklen war der kürzeste ${shortest} und der längste ${longest} Tage lang (${longest - shortest} Tage Unterschied). Bei Erwachsenen liegt dieser Unterschied meist bei höchstens 7–9 Tagen.`,
    },
    frequent: {
      title: "Einige deiner Zyklen sind kurz",
      body: (count, cycles) =>
        `${count} deiner letzten ${cycles} Zyklen waren kürzer als 24 Tage. Bei Erwachsenen dauert ein Zyklus meist 24–38 Tage.`,
    },
    infrequent: {
      title: "Einige deiner Zyklen sind lang",
      body: (count, cycles) =>
        `${count} deiner letzten ${cycles} Zyklen waren länger als 38 Tage. Bei Erwachsenen dauert ein Zyklus meist 24–38 Tage.`,
    },
    prolongedBleeding: {
      title: "Deine Blutung dauert manchmal lange",
      body: (count, periods) =>
        `Bei ${count} deiner letzten ${periods} Perioden dauerte die Blutung länger als 8 Tage. Normalerweise dauert sie höchstens 8 Tage.`,
    },
    sourceFigo: "Quelle: FIGO 2018, normale Menstruationsparameter bei Erwachsenen",
    sourceAcog: "Quelle: ACOG Committee Opinion Nr. 651",
    advice:
      "Wenn deine Einträge stimmen, empfehlen wir, mit einer Ärztin oder einem Arzt darüber zu sprechen. Wenn du eine Periode vergessen oder ein falsches Datum eingetragen hast, kann diese Beobachtung falsch sein – prüfe zuerst deine Einträge.",
    howDecided: "Bereiche und Quellen",
  },

  method: {
    title: "Wie wird die Vorhersage berechnet?",
    methodTitle: "Methode",
    steps: [
      "Nächste Periode: Der Median deiner letzten 6 Zyklen wird zum Beginn deiner letzten Periode addiert. Der Median wird von einem einzelnen ungewöhnlichen Zyklus weniger beeinflusst als der Durchschnitt.",
      "Bereich: eine Standardabweichung deiner letzten Zyklen (mindestens 1, höchstens 10 Tage). Etwa zwei Drittel der Zyklen liegen in diesem Bereich.",
      "Eisprung: Von der nächsten Periode werden 14 Tage zurückgezählt. Die Phase vor der Periode (Lutealphase) ist von Person zu Person recht konstant.",
      "Fruchtbares Fenster: von 5 Tagen vor bis 1 Tag nach dem Eisprung. Spermien können bis zu 5 Tage überleben.",
      "Abstände unter 15 oder über 60 Tagen gelten als Eingabefehler und werden nicht berücksichtigt.",
    ],
    yourDataTitle: "Deine Daten",
    cyclesUsed: "Verwendete Zyklen",
    median: "Medianer Zyklus",
    range: "Kürzester – längster",
    variation: "Standardabweichung",
    confidence: "Zuverlässigkeit",
    noData: "Noch keine Zykluslänge gemessen; es wird ein durchschnittlicher Zyklus von 28 Tagen angenommen.",
    accuracyTitle: "Genauigkeit früherer Vorhersagen",
    accuracyBody: (count, error) => `Deine letzten ${count} Vorhersagen lagen im Schnitt ${error} Tage daneben.`,
    biasLate: (days) => `Deine Periode kommt meist ${days} Tage nach der Vorhersage.`,
    biasEarly: (days) => `Deine Periode kommt meist ${days} Tage vor der Vorhersage.`,
    accuracyNone:
      "Noch nicht genug Vorhersagen zum Messen. Wenn du den Beginn einer Periode einträgst, wird die an diesem Tag angezeigte Vorhersage gespeichert und mit dem tatsächlichen Datum verglichen.",
    limitsTitle: "Grenzen",
    limitsBody:
      "Dies ist eine Kalendermethode: Sie betrachtet nur frühere Zykluslängen. Stress, Krankheit, Medikamente, Verhütung oder Stillen kann sie nicht berücksichtigen. Der Eisprungtag ist eine Schätzung, keine Messung, und darf nicht zur Verhütung verwendet werden.",
    thresholdsTitle: "Bereiche für die Beobachtungen",
    thresholdsBody:
      "Bei Erwachsenen dauert ein normaler Zyklus 24–38 Tage, der Unterschied zwischen kürzestem und längstem Zyklus beträgt je nach Alter 7–9 Tage und die Blutung dauert höchstens 8 Tage (FIGO 2018). Bei Jugendlichen können Zyklen zwischen 21 und 45 Tagen liegen (ACOG). Da wir dein Alter nicht kennen, verwenden die Beobachtungen die weiteren Grenzen dieser Bereiche, warten mindestens 3 Zyklen ab und melden sich nie wegen eines einzelnen ungewöhnlichen Zyklus.",
    sourcesTitle: "Quellen",
  },

  partner: {
    title: "Partner",
    unavailable: "Das Teilen mit dem Partner kommt bald.",
    intro:
      "Teile deinen Zyklus mit deinem Partner: Er sieht deinen Zyklustag, den Zeitraum deiner nächsten Periode und dein fruchtbares Fenster in Döngüm auf seinem eigenen Handy.",
    privacyTitle: "Datenschutz",
    privacyBody:
      "Die geteilte Zusammenfassung wird auf deinem Handy verschlüsselt; der Schlüssel steckt nur im Einladungscode. Unser Server kann deine Daten nicht lesen. Notizen, Temperatur und Blutungsstärke werden nie geteilt. Du kannst die Verbindung jederzeit trennen.",
    ownerTitle: "Deinen Zyklus teilen",
    invite: "Partner einladen",
    waiting: "Warte darauf, dass dein Partner die Einladung annimmt.",
    connected: "Dein Partner ist verbunden. Deine Zusammenfassung wird automatisch aktualisiert.",
    statusUnknown: "Die Verbindung kann gerade nicht geprüft werden.",
    sendInvite: "Einladungscode senden",
    inviteMessage: (code) =>
      `Ich möchte meinen Zyklus in Döngüm mit dir teilen. Geh in der App zu Einstellungen → Partner → „Ich habe einen Einladungscode“ und füge diesen Code ein:\n\n${code}`,
    inviteHint:
      "Schick den Code nur deinem Partner: Wer den Code hat, kann deine Zusammenfassung sehen. Eine neue Einladung macht den alten Code ungültig.",
    newInvite: "Neuen Einladungscode erstellen",
    shareMood: "Auch Stimmung und Symptome von heute teilen",
    stop: "Teilen beenden",
    stopTitle: "Teilen beenden?",
    stopBody: "Dein Partner sieht deinen Zyklus nicht mehr und die verschlüsselte Zusammenfassung auf dem Server wird gelöscht.",
    followTitle: "Zyklus deiner Partnerin",
    joinPrompt: "Wenn dir deine Partnerin einen Einladungscode geschickt hat, füge ihn hier ein.",
    codeLabel: "Einladungscode",
    join: "Verbinden",
    leave: "Verbindung trennen",
    leaveTitle: "Verbindung trennen?",
    leaveBody: "Du siehst den Zyklus deiner Partnerin nicht mehr. Für eine neue Verbindung ist ein neuer Einladungscode nötig.",
    noSnapshot: "Deine Partnerin hat noch keine Zusammenfassung geteilt.",
    unreadable: "Diese Zusammenfassung stammt aus einer neueren Version; aktualisiere die App, um sie zu sehen.",
    updated: (date) => `Zuletzt aktualisiert: ${date}`,
    cycleDay: (n) => `Zyklustag ${n}`,
    onPeriod: "Hat gerade ihre Periode",
    nextPeriod: "Nächste Periode",
    fertile: "Fruchtbares Fenster",
    ovulation: "Voraussichtlicher Eisprung: ",
    mood: "Stimmung heute: ",
    symptoms: "Symptome heute: ",
    serverTitle: "Meine Daten auf dem Server",
    serverBody:
      "Für das Teilen speichert der Server nur eine anonyme Geräte-ID und die verschlüsselte Zusammenfassung – keinen Namen, keine E-Mail und keine lesbaren Gesundheitsdaten.",
    deleteServer: "Meine Daten auf dem Server löschen",
    deleteServerTitle: "Deine Daten auf dem Server löschen?",
    deleteServerBody:
      "Teilen und Verbindungen enden und die verschlüsselten Daten auf dem Server werden endgültig gelöscht. Die Einträge auf deinem Handy bleiben erhalten.",
    todayTitle: "Deine Partnerin",
    settingsHint: "Teile deinen Zyklus Ende-zu-Ende-verschlüsselt mit deinem Partner oder verfolge den Zyklus deiner Partnerin.",
    open: "Partner-Einstellungen",
    errors: {
      notConfigured: "Das Teilen mit dem Partner kommt bald.",
      network: "Server nicht erreichbar. Prüfe deine Internetverbindung.",
      invalidInvite: "Dieser Einladungscode ist ungültig oder kann nicht mehr verwendet werden.",
      alreadyJoined: "Ein anderes Handy hat diese Einladung bereits verwendet. Bitte um einen neuen Code.",
      ownInvite: "Du kannst dich nicht mit deiner eigenen Einladung verbinden.",
      gone: "Diese Freigabe gibt es nicht mehr.",
      unauthorized: "Die Sitzung konnte nicht erneuert werden. Versuche es später noch einmal.",
      rateLimited: "Zu viele Versuche. Versuche es gleich noch einmal.",
      unknown: "Etwas ist schiefgelaufen. Versuche es später noch einmal.",
    },
  },

  welcome: {
    tagline: "Behalte deinen Zyklus im Blick und sieh deine nächste Periode kommen.",
    localData:
      "Deine Einträge werden nur auf diesem Handy gespeichert. Du brauchst kein Konto und deine Daten werden nie an einen Server gesendet.",
    understood: "Ich habe das gelesen und verstanden.",
    start: "Los geht’s",
  },

  ring: {
    cycleDay: (n) => `Tag ${n}`,
  },

  phaseStrip: {
    day: (n) => `Tag ${n}`,
    range: (from, to) => `Tag ${from}–${to}`,
  },

  today: {
    endedToday: "Deine Periode ist heute zu Ende gegangen",
    onPeriod: "Du hast deine Periode",
    noData: "Noch keine Einträge",
    noDataHint: "Trag deine erste Periode ein",
    daysUntil: (n) => `Noch ${plural(n, "Tag", "Tage")} bis zur Periode`,
    dueToday: "Deine Periode ist heute fällig",
    late: (n) => `Deine Periode ist ${plural(n, "Tag", "Tage")} überfällig`,
    endMarkedToday: "Du hast heute als letzten Tag markiert.",
    undo: "Rückgängig",
    stillBleedingHint: "Blutest du noch? Du kannst den letzten Tag auf heute verschieben.",
    periodEnded: "Meine Periode ist vorbei",
    periodStarted: "Meine Periode hat begonnen",
    nextPeriod: "Nächste Periode",
    estimateNote: "Schätzung: Die Genauigkeit steigt, je mehr Zyklen du einträgst.",
    mostLikely: (date) => `Am wahrscheinlichsten: ${date}`,
    confidenceLine: (level, cycles, spread) =>
      `Zuverlässigkeit: ${level} · basierend auf ${plural(cycles, "Zyklus", "Zyklen")}, ±${plural(spread, "Tag", "Tage")}`,
    variableNote: "Deine Zyklen schwanken stark, daher ist der Bereich breit und die Vorhersage weniger zuverlässig.",
    howCalculated: "Wie wird das berechnet?",
    insightsTeaser: (count) =>
      count === 1
        ? "Deine Einträge zeigen 1 Beobachtung, die einen Blick wert ist."
        : `Deine Einträge zeigen ${count} Beobachtungen, die einen Blick wert sind.`,
    seeInsights: "Beobachtungen ansehen",
    phases: "Zyklusphasen",
    todayLog: "Heutiger Eintrag",
    flowLine: (value) => `Blutung: ${value}`,
    moodLine: (value) => `Stimmung: ${value}`,
    symptomsLine: (value) => `Symptome: ${value}`,
    temperatureLine: (value) => `Basaltemperatur: ${value} °C`,
    noLog: "Heute nichts eingetragen.",
    addLog: "Eintrag hinzufügen",
    addPastHint: "Wenn du frühere Perioden einträgst, werden die Vorhersagen sofort genauer.",
  },

  calendar: {
    previousMonth: "Vorheriger Monat",
    nextMonth: "Nächster Monat",
    legendPeriod: "Periode (eingetragen)",
    legendPredicted: "Erwartete Periode",
    legendFertile: "Fruchtbares Fenster",
    legendOvulation: "Voraussichtlicher Eisprung",
    tapHint: "Tippe auf einen Tag, um einen Eintrag hinzuzufügen.",
  },

  fertility: {
    needPeriod: "Trag zuerst den Beginn einer Periode ein, um dein fruchtbares Fenster vorherzusagen.",
    window: "Fruchtbares Fenster",
    opensIn: (days) =>
      days === 1 ? "Das Fenster öffnet sich morgen." : `Das Fenster öffnet sich in ${plural(days, "Tag", "Tagen")}.`,
    inWindow: "Du bist gerade in deinem fruchtbaren Fenster.",
    passed: "Das Fenster dieses Zyklus ist vorbei.",
    ovulation: "Voraussichtlicher Eisprung: ",
    estimateNote: "Schätzung: noch nicht genug Einträge.",
    byDay: "Wahrscheinlichkeit nach Tag",
    ovulationTag: " · Eisprung",
    todayTag: " · heute",
  },

  stats: {
    cycle: "Zyklus",
    average: "Durchschnittlicher Zyklus",
    median: "Medianer Zyklus",
    shortest: "Kürzester",
    longest: "Längster",
    averagePeriod: "Durchschnittliche Periodenlänge",
    regularity: "Regelmäßigkeit",
    notYet: "Noch unbekannt",
    regular: (variation) => `Regelmäßig (±${plural(variation, "Tag", "Tage")})`,
    variable: (variation) => `Unregelmäßig (±${plural(variation, "Tag", "Tage")})`,
    counted: "Gezählte Zyklen",
    estimateNote: "* Schätzung: Echte Werte erscheinen, sobald du mindestens zwei Periodenbeginne eingetragen hast.",
    history: "Zyklusverlauf",
    noHistory: "Noch keine Zyklen eingetragen.",
    cycleLength: (n) => `${n}-Tage-Zyklus`,
    ongoing: "Läuft",
    bleeding: (n) => `${plural(n, "Tag", "Tage")} Blutung`,
    noEnd: "Ende nicht markiert",
    longPressHint: "Halte einen Zyklus gedrückt, um ihn zu löschen.",
    deleteTitle: "Zyklus löschen",
    deleteBody: (date) => `Den am ${date} begonnenen Zyklus löschen? Das kann nicht rückgängig gemacht werden.`,
  },

  day: {
    period: "Periode",
    futureNote: "Eine Periode kann nicht in der Zukunft beginnen.",
    endedThisDay: "Die Blutung ist an diesem Tag als beendet markiert.",
    endHere: "Als letzten Tag festlegen",
    startHere: "Meine Periode hat an diesem Tag begonnen",
    deleteStart: "Periodenbeginn an diesem Tag löschen",
    deletePeriod: "Diese Periode löschen",
    deleteTitle: "Zyklus löschen",
    deleteBody: "Den an diesem Tag eingetragenen Periodenbeginn löschen?",
    flow: "Blutung",
    mood: "Stimmung",
    symptoms: "Symptome",
    temperature: "Basaltemperatur (°C)",
    temperaturePlaceholder: "36,6",
    note: "Notiz",
  },

  settings: {
    theme: "Design",
    themeA11y: (name) => `Design ${name}`,
    language: "Sprache",
    languageAuto: "Automatisch",
    languageAutoHint: "Bei „Automatisch“ wird die Sprache deines Handys verwendet.",
    directionTitle: "App neu öffnen",
    directionBody:
      "Die Layoutrichtung (rechts nach links / links nach rechts) ändert sich, nachdem du die App geschlossen und wieder geöffnet hast.",
    insights: "Zyklusbeobachtungen",
    insightsToggle: "Beobachtungen anzeigen",
    insightsHint:
      "Wenn deine Einträge außerhalb klinischer Bereiche liegen, siehst du einen Hinweis auf den Seiten Heute und Auswertung. Es werden keine Benachrichtigungen gesendet.",
    lengths: "Standardlängen",
    lengthsHint: "Leer lassen, um sie aus deinen Einträgen zu berechnen.",
    cycleLength: "Zykluslänge (Tage)",
    periodLength: "Periodenlänge (Tage)",
    privacy: "Datenschutz",
    appLock: "App-Sperre",
    appLockHint: "Beim Öffnen oder Zurückkehren zur App wird die Sperre deines Handys (Fingerabdruck, Gesicht oder PIN) verlangt.",
    noDeviceLock: "Richte zuerst in den Einstellungen deines Handys eine Bildschirmsperre (PIN, Muster oder Fingerabdruck) ein.",
    lockPromptOn: "App-Sperre einschalten",
    lockPromptOff: "App-Sperre ausschalten",
    lockFailed: "Die App-Sperre konnte nicht geändert werden.",
    adPrivacy: "Datenschutzoptionen für Werbung",
    reminders: "Erinnerungen",
    beforePeriod: "Vor Beginn deiner Periode",
    off: "Aus",
    fertileStart: "Wenn das fruchtbare Fenster beginnt",
    remindersHint:
      "Erinnerungen können auf dem Sperrbildschirm erscheinen. Wenn andere sie nicht sehen sollen, blende den Text aus: Dann erwähnen sie nie Periode oder Fruchtbarkeit.",
    discreet: "Erinnerungstext ausblenden",
    reminderTime: "Uhrzeit der Erinnerung",
    reminderTimeFree: (time) => `In der kostenlosen Version fest auf ${time}.`,
    pill: "Tägliche Pillenerinnerung",
    pillHint: "Jeden Tag kommt zur gewählten Uhrzeit eine neutrale Benachrichtigung.",
    pillTime: "Pillenzeit",
    premiumLocked: "Diese Funktion gehört zu Premium.",
    premiumTitle: "Premium",
    premiumActive: "Premium ist aktiv. Danke!",
    premiumHint: "Keine Werbung, Teilen mit dem Partner, zusätzliche Designs und erweiterte Erinnerungen.",
    premiumCta: "Premium holen",
    devPremium: "Entwickler: Premium testen",
    permissionDenied: "Benachrichtigungen sind nicht erlaubt. Erlaube sie für Döngüm in den Einstellungen deines Handys.",
    data: "Deine Daten",
    dataHint:
      "Deine Einträge werden nur auf diesem Handy gespeichert und nie an einen Server gesendet. Wenn du die App deinstallierst, werden sie gelöscht; ist die Datensicherung deines Handys aktiv, werden sie auf einem neuen Handy wiederhergestellt.",
    exportData: "Einträge exportieren",
    exportHint:
      "Speichere deine Einträge in einer Datei und schick sie an deinen Cloud-Speicher, deine E-Mail oder dein neues Handy. Die Datei ist nicht verschlüsselt und enthält Gesundheitsdaten – bewahre sie an einem vertrauenswürdigen Ort auf.",
    exportTitle: "Döngüm-Sicherung",
    importData: "Aus Datei wiederherstellen",
    importTitle: "Diese Sicherung wiederherstellen?",
    importBody: (cycles, logs) =>
      `Die Einträge auf diesem Handy werden gelöscht und durch ${cycles} Zyklen und ${logs} Tageseinträge aus der Datei ersetzt. Das kann nicht rückgängig gemacht werden.`,
    importConfirm: "Wiederherstellen",
    importDone: (cycles, logs) => `${cycles} Zyklen und ${logs} Tageseinträge wiederhergestellt.`,
    deleteAll: "Alle Einträge löschen",
    deleteAllBody: "Alle Zyklus- und Tageseinträge auf diesem Handy werden endgültig gelöscht. Das kann nicht rückgängig gemacht werden.",
  },

  pastPeriod: {
    title: "Frühere Periode hinzufügen",
    intro:
      "Trag Perioden ein, an die du dich erinnerst. Tippe auf den ersten und dann auf den letzten Tag. Bei nur einem Tag tippe zweimal auf denselben Tag.",
    pickStart: "Tippe auf den ersten Tag.",
    pickEnd: "Tippe jetzt auf den letzten Tag.",
    save: "Speichern",
    saved: "Hinzugefügt. Du kannst gern noch eine hinzufügen.",
    existing: "Eingetragene Periode",
    selected: "Ausgewählt",
  },

  lock: {
    prompt: "Döngüm entsperren",
    locked: "Deine Einträge sind gesperrt.",
    unlock: "Entsperren",
  },

  notifications: {
    channel: "Erinnerungen",
    period: "In deinem Kalender steht bald ein Tag an.",
    fertile: "In deinem Kalender beginnt heute etwas Neues.",
    pill: "Zeit für deine tägliche Erinnerung.",
    periodSoon: (days) => `Deine Periode beginnt in ${plural(days, "Tag", "Tagen")} (Schätzung).`,
    fertileToday: "Dein fruchtbares Fenster beginnt heute (Schätzung).",
  },

  premium: {
    title: "Döngüm Premium",
    subtitle: "Verfolge deinen Zyklus ohne Werbung und teile ihn mit deinem Partner.",
    features: [
      { title: "Keine Werbung", body: "Du siehst auf keiner Seite Werbung." },
      {
        title: "Teilen mit dem Partner",
        body: "Dein Partner verfolgt deinen Zyklus auf seinem eigenen Handy; du entscheidest, was geteilt wird. Hat einer von euch Premium, ist es für beide freigeschaltet. (Demnächst)",
      },
      { title: "Zusätzliche Designs", body: "Polarlicht und neue Designs, sobald sie erscheinen." },
      { title: "Erweiterte Erinnerungen", body: "Wähle die Uhrzeit deiner Erinnerungen und richte eine tägliche Pillenerinnerung ein." },
    ],
    monthly: "Monatlich",
    yearly: "Jährlich",
    bestValue: "Bester Preis",
    priceFromStore: "Preis wird im Store angezeigt",
    trial: "Die ersten 7 Tage sind kostenlos. Kündige vor Ende des Testzeitraums und es wird nichts berechnet.",
    subscribe: "7 Tage kostenlos testen",
    comingSoon: "Käufe sind möglich, sobald die App im Store verfügbar ist.",
    restore: "Käufe wiederherstellen",
    terms:
      "Dein Abo verlängert sich am Ende jedes Zeitraums automatisch, bis du kündigst. Du kannst jederzeit in den Abo-Einstellungen deines Stores kündigen.",
    active: "Premium ist aktiv. Alle Funktionen sind freigeschaltet.",
  },
};
