import type { Messages } from "./tr";

/** Français. Yapı `tr.ts` ile birebir aynı olmak zorunda (bkz. `Messages`). */

// Fransızcada 0 ve 1 tekildir.
const plural = (n: number, one: string, other: string) => `${n} ${n <= 1 ? one : other}`;
const MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];
const SHORT_MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const fr: Messages = {
  common: {
    appName: "Döngüm",
    cancel: "Annuler",
    yes: "Oui",
    delete: "Supprimer",
    save: "Enregistrer",
    saved: "Enregistré.",
    retry: "Réessayer",
    edit: "Modifier",
    days: (n) => plural(n, "jour", "jours"),
  },

  dates: {
    months: MONTHS,
    weekdaysShort: ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."],
    long: (day, month, year) => `${day === 1 ? "1er" : day} ${month} ${year}`,
    short: (day, month) => `${day === 1 ? "1er" : day} ${SHORT_MONTHS[MONTHS.indexOf(month)] ?? month}`,
    monthYear: (month, year) => `${capitalize(month)} ${year}`,
    time: (hour) => `${String(hour).padStart(2, "0")} h`,
    relative: (days) => {
      if (days === 0) return "aujourd’hui";
      if (days === 1) return "demain";
      if (days === -1) return "hier";
      if (days > 1) return `dans ${plural(days, "jour", "jours")}`;
      return `il y a ${plural(Math.abs(days), "jour", "jours")}`;
    },
  },

  errors: {
    unexpected: "Une erreur s’est produite.",
    loadFailed: "Impossible de charger vos données.",
    saveFailed: "Impossible d’enregistrer.",
    invalidDate: "Date non valide.",
    cycleNotFound: "Cycle introuvable.",
    noCycleToEnd: "Il n’y a aucun cycle à terminer.",
    futureStart: "Des règles ne peuvent pas commencer à une date future.",
    endBeforeStart: "Les règles ne peuvent pas se terminer avant d’avoir commencé.",
    periodTooLong: (max) => `Des règles ne peuvent pas durer plus de ${max} jours.`,
    invalidFlow: "Intensité du flux non valide.",
    invalidMood: "Humeur non valide.",
    temperatureRange: "La température doit être comprise entre 34 et 43 °C.",
    invalidBackup: "Ce fichier n’est pas une sauvegarde Döngüm valide ou il est endommagé. Vos données n’ont pas été modifiées.",
    periodOverlap: "Ces dates chevauchent d’autres règles déjà enregistrées.",
    tooSoon: "De nouvelles règles ne peuvent commencer qu’au moins 15 jours après le début des précédentes. Si vous saignez encore, déplacez plutôt ici le dernier jour des règles précédentes.",
    lengthRange: (field, min, max) =>
      `${field === "cycleLength" ? "La durée du cycle" : "La durée des règles"} doit être comprise entre ${min} et ${max} jours.`,
  },

  labels: {
    flow: {
      spotting: "Spotting",
      light: "Léger",
      medium: "Moyen",
      heavy: "Abondant",
    },
    mood: {
      great: "Super",
      good: "Bien",
      neutral: "Correct",
      low: "Déprimée",
      irritable: "Irritable",
      anxious: "Anxieuse",
    },
    symptom: {
      cramps: "Crampes",
      headache: "Maux de tête",
      bloating: "Ballonnements",
      backache: "Mal de dos",
      tender_breasts: "Seins sensibles",
      acne: "Acné",
      fatigue: "Fatigue",
      nausea: "Nausées",
      insomnia: "Insomnie",
      cravings: "Fringales",
    },
    phase: {
      menstrual: "Règles",
      follicular: "Phase folliculaire",
      ovulation: "Ovulation",
      luteal: "Phase lutéale",
    },
    phaseAlias: {
      menstrual: "Règles",
      follicular: null,
      ovulation: null,
      luteal: null,
    },
    fertility: {
      peak: "Maximale",
      high: "Élevée",
      medium: "Moyenne",
      low: "Faible",
      none: "Très faible",
    },
    confidence: {
      high: "Élevée",
      medium: "Moyenne",
      low: "Faible",
    },
    theme: {
      rose: "Rose",
      bloom: "Lavande",
      ocean: "Océan",
      forest: "Forêt",
      aurora: "Aurore",
    },
  },

  tabs: {
    today: "Aujourd’hui",
    calendar: "Calendrier",
    fertility: "Fertilité",
    stats: "Statistiques",
    settings: "Réglages",
    day: "Jour",
  },

  disclaimer:
    "Döngüm sert uniquement au suivi personnel et ne remplace pas un avis, un diagnostic ou un traitement " +
    "médical. Les prévisions sont des estimations fondées sur vos données passées et ne doivent pas être " +
    "utilisées comme méthode de contraception. Parlez à un médecin des décisions concernant votre santé.",

  contraception:
    "Il s’agit d’une estimation ; le jour réel de l’ovulation varie d’un cycle à l’autre. Ne l’utilisez pas comme contraception.",

  insights: {
    title: "Observations sur le cycle",
    intro: "Vos données récentes ont été comparées à des valeurs cliniques publiées. Ce n’est pas un diagnostic.",
    noRecentPeriod: {
      title: "Aucunes règles enregistrées depuis longtemps",
      body: (days) =>
        `${days} jours se sont écoulés depuis le début de vos dernières règles. Trois mois sans règles font partie des situations que les recommandations conseillent de faire vérifier.`,
    },
    irregular: {
      title: "La durée de votre cycle varie beaucoup",
      body: (shortest, longest, cycles) =>
        `Sur vos ${cycles} derniers cycles, le plus court a duré ${shortest} jours et le plus long ${longest} (soit ${longest - shortest} jours d’écart). Chez l’adulte, cet écart reste généralement de 7 à 9 jours au maximum.`,
    },
    frequent: {
      title: "Certains de vos cycles sont courts",
      body: (count, cycles) =>
        `${count} de vos ${cycles} derniers cycles ont duré moins de 24 jours. Chez l’adulte, un cycle dure généralement de 24 à 38 jours.`,
    },
    infrequent: {
      title: "Certains de vos cycles sont longs",
      body: (count, cycles) =>
        `${count} de vos ${cycles} derniers cycles ont duré plus de 38 jours. Chez l’adulte, un cycle dure généralement de 24 à 38 jours.`,
    },
    prolongedBleeding: {
      title: "Vos saignements durent parfois longtemps",
      body: (count, periods) =>
        `Lors de ${count} de vos ${periods} dernières règles, les saignements ont duré plus de 8 jours. Ils ne durent normalement pas plus de 8 jours.`,
    },
    sourceFigo: "Source : FIGO 2018, paramètres menstruels normaux chez l’adulte",
    sourceAcog: "Source : ACOG Committee Opinion n° 651",
    advice:
      "Si vos données sont correctes, nous vous suggérons d’en parler à un médecin. Si vous avez oublié d’enregistrer des règles ou saisi une mauvaise date, cette observation peut être fausse : vérifiez d’abord vos données.",
    howDecided: "Valeurs et sources",
  },

  method: {
    title: "Comment la prévision est-elle calculée ?",
    methodTitle: "Méthode",
    steps: [
      "Prochaines règles : la médiane de vos 6 derniers cycles est ajoutée au début de vos dernières règles. La médiane est moins influencée qu’une moyenne par un cycle inhabituel.",
      "Fourchette : un écart type de vos cycles récents (au moins 1 jour, au plus 10). Environ deux tiers des cycles se situent dans cette fourchette.",
      "Ovulation : on compte 14 jours en arrière à partir des prochaines règles. La phase qui précède les règles (phase lutéale) est assez constante d’une personne à l’autre.",
      "Fenêtre de fertilité : de 5 jours avant à 1 jour après l’ovulation. Les spermatozoïdes peuvent survivre jusqu’à 5 jours.",
      "Les écarts de moins de 15 jours ou de plus de 60 jours sont considérés comme des erreurs de saisie et ignorés.",
    ],
    yourDataTitle: "Vos données",
    cyclesUsed: "Cycles utilisés",
    median: "Cycle médian",
    range: "Plus court – plus long",
    variation: "Écart type",
    confidence: "Fiabilité",
    noData: "Aucune durée de cycle mesurée pour l’instant ; un cycle moyen de 28 jours est supposé.",
    accuracyTitle: "Précision des prévisions passées",
    accuracyBody: (count, error) => `Vos ${count} dernières prévisions se sont trompées de ${error} jours en moyenne.`,
    biasLate: (days) => `Vos règles arrivent généralement ${days} jours après la prévision.`,
    biasEarly: (days) => `Vos règles arrivent généralement ${days} jours avant la prévision.`,
    accuracyNone:
      "Pas encore assez de prévisions pour mesurer la précision. Lorsque vous enregistrez le début de vos règles, la prévision affichée ce jour-là est conservée et comparée à la date réelle.",
    limitsTitle: "Limites",
    limitsBody:
      "Il s’agit d’une méthode calendaire : elle ne tient compte que de la durée de vos cycles passés. Elle ne peut pas prendre en compte le stress, une maladie, des médicaments, une contraception ou l’allaitement. Le jour de l’ovulation est une estimation, pas une mesure, et ne doit pas servir de contraception.",
    thresholdsTitle: "Valeurs utilisées pour les observations",
    thresholdsBody:
      "Chez l’adulte, un cycle normal dure de 24 à 38 jours, l’écart entre le cycle le plus court et le plus long est de 7 à 9 jours selon l’âge, et les saignements durent au maximum 8 jours (FIGO 2018). Chez l’adolescente, les cycles peuvent aller de 21 à 45 jours (ACOG). Comme nous ne connaissons pas votre âge, les observations utilisent les limites les plus larges, attendent au moins 3 cycles et ne signalent jamais un cycle inhabituel isolé.",
    sourcesTitle: "Sources",
  },

  partner: {
    title: "Partenaire",
    unavailable: "Le partage avec votre partenaire arrive bientôt.",
    intro:
      "Partagez votre cycle avec votre partenaire : il voit le jour de votre cycle, la période de vos prochaines règles et votre fenêtre de fertilité dans Döngüm, sur son propre téléphone.",
    privacyTitle: "Confidentialité",
    privacyBody:
      "Le résumé partagé est chiffré sur votre téléphone ; la clé se trouve uniquement dans le code d’invitation. Notre serveur ne peut pas lire vos données. Vos notes, votre température et votre flux ne sont jamais partagés. Vous pouvez vous déconnecter à tout moment.",
    ownerTitle: "Partager votre cycle",
    invite: "Inviter votre partenaire",
    waiting: "En attente de l’acceptation de votre partenaire.",
    connected: "Votre partenaire est connecté. Votre résumé se met à jour automatiquement.",
    statusUnknown: "Impossible de vérifier la connexion pour le moment.",
    sendInvite: "Envoyer le code d’invitation",
    inviteMessage: (code) =>
      `J’aimerais partager mon cycle avec toi dans Döngüm. Dans l’app, va dans Réglages → Partenaire → « J’ai un code d’invitation » et colle ce code :\n\n${code}`,
    inviteHint:
      "N’envoyez le code qu’à votre partenaire : toute personne qui l’a peut voir votre résumé. Créer une nouvelle invitation rend l’ancien code invalide.",
    newInvite: "Créer un nouveau code",
    shareMood: "Partager aussi mon humeur et mes symptômes du jour",
    stop: "Arrêter le partage",
    stopTitle: "Arrêter le partage ?",
    stopBody: "Votre partenaire ne verra plus votre cycle et le résumé chiffré sur le serveur sera supprimé.",
    followTitle: "Le cycle de votre partenaire",
    joinPrompt: "Si votre partenaire vous a envoyé un code d’invitation, collez-le ici.",
    codeLabel: "Code d’invitation",
    join: "Se connecter",
    leave: "Se déconnecter",
    leaveTitle: "Se déconnecter ?",
    leaveBody: "Vous ne verrez plus le cycle de votre partenaire. Pour vous reconnecter, il faudra un nouveau code.",
    noSnapshot: "Votre partenaire n’a pas encore partagé de résumé.",
    unreadable: "Ce résumé provient d’une version plus récente ; mettez l’app à jour pour le voir.",
    updated: (date) => `Dernière mise à jour : ${date}`,
    cycleDay: (n) => `Jour ${n} du cycle`,
    onPeriod: "A ses règles en ce moment",
    nextPeriod: "Prochaines règles",
    fertile: "Fenêtre de fertilité",
    ovulation: "Ovulation prévue : ",
    mood: "Humeur du jour : ",
    symptoms: "Symptômes du jour : ",
    serverTitle: "Mes données sur le serveur",
    serverBody:
      "Pour le partage, le serveur ne conserve qu’un identifiant d’appareil anonyme et le résumé chiffré ; aucun nom, e-mail ni donnée de santé lisible.",
    deleteServer: "Supprimer mes données du serveur",
    deleteServerTitle: "Supprimer vos données du serveur ?",
    deleteServerBody:
      "Les partages et les connexions prennent fin et les données chiffrées sur le serveur sont définitivement supprimées. Les données de votre téléphone ne sont pas touchées.",
    todayTitle: "Votre partenaire",
    settingsHint: "Partagez votre cycle avec votre partenaire, chiffré de bout en bout, ou suivez le cycle de votre partenaire.",
    open: "Réglages partenaire",
    errors: {
      notConfigured: "Le partage avec votre partenaire arrive bientôt.",
      network: "Impossible de joindre le serveur. Vérifiez votre connexion internet.",
      invalidInvite: "Ce code d’invitation n’est pas valide ou n’est plus utilisable.",
      alreadyJoined: "Un autre téléphone a déjà utilisé cette invitation. Demandez un nouveau code à votre partenaire.",
      ownInvite: "Vous ne pouvez pas vous connecter à votre propre invitation.",
      gone: "Ce partage n’existe plus.",
      unauthorized: "Impossible de renouveler votre session. Réessayez plus tard.",
      rateLimited: "Trop de tentatives. Réessayez dans un moment.",
      unknown: "Une erreur s’est produite. Réessayez plus tard.",
    },
  },

  welcome: {
    tagline: "Suivez votre cycle et voyez venir vos prochaines règles.",
    localData:
      "Vos données sont enregistrées uniquement sur ce téléphone. Aucun compte n’est nécessaire et vos données ne sont jamais envoyées à un serveur.",
    understood: "J’ai lu et compris.",
    start: "Commencer",
  },

  ring: {
    cycleDay: (n) => `Jour ${n}`,
  },

  phaseStrip: {
    day: (n) => `Jour ${n}`,
    range: (from, to) => `Jours ${from}–${to}`,
  },

  today: {
    endedToday: "Vos règles se sont terminées aujourd’hui",
    onPeriod: "Vous avez vos règles",
    noData: "Aucune donnée pour l’instant",
    noDataHint: "Enregistrez vos premières règles",
    daysUntil: (n) => `Plus que ${plural(n, "jour", "jours")} avant vos règles`,
    dueToday: "Vos règles sont attendues aujourd’hui",
    late: (n) => `Vos règles ont ${plural(n, "jour", "jours")} de retard`,
    endMarkedToday: "Vous avez marqué aujourd’hui comme dernier jour.",
    undo: "Annuler",
    stillBleedingHint: "Vous saignez encore ? Vous pouvez déplacer le dernier jour à aujourd’hui.",
    periodEnded: "Mes règles sont finies",
    periodStarted: "Mes règles ont commencé",
    nextPeriod: "Prochaines règles",
    estimateNote: "Estimation : la précision s’améliore à mesure que vous enregistrez des cycles.",
    mostLikely: (date) => `Le plus probable : ${date}`,
    confidenceLine: (level, cycles, spread) =>
      `Fiabilité : ${level} · d’après ${plural(cycles, "cycle", "cycles")}, ±${plural(spread, "jour", "jours")}`,
    variableNote: "Vos cycles varient beaucoup : la fourchette est large et la prévision moins fiable.",
    howCalculated: "Comment est-ce calculé ?",
    insightsTeaser: (count) =>
      count <= 1
        ? `Vos données montrent ${count} observation à regarder.`
        : `Vos données montrent ${count} observations à regarder.`,
    seeInsights: "Voir les observations",
    phases: "Phases du cycle",
    todayLog: "Aujourd’hui",
    flowLine: (value) => `Flux : ${value}`,
    moodLine: (value) => `Humeur : ${value}`,
    symptomsLine: (value) => `Symptômes : ${value}`,
    temperatureLine: (value) => `Température basale : ${value} °C`,
    noLog: "Rien d’enregistré aujourd’hui.",
    addLog: "Ajouter une entrée",
    addPastHint: "Ajouter vos règles passées rend les prévisions plus précises tout de suite.",
  },

  calendar: {
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    legendPeriod: "Règles (enregistrées)",
    legendPredicted: "Règles prévues",
    legendFertile: "Fenêtre de fertilité",
    legendOvulation: "Ovulation prévue",
    tapHint: "Touchez un jour pour ajouter une entrée.",
  },

  fertility: {
    needPeriod: "Enregistrez d’abord le début de vos règles pour prévoir votre fenêtre de fertilité.",
    window: "Fenêtre de fertilité",
    opensIn: (days) =>
      days === 1 ? "La fenêtre s’ouvre demain." : `La fenêtre s’ouvre dans ${plural(days, "jour", "jours")}.`,
    inWindow: "Vous êtes dans votre fenêtre de fertilité.",
    passed: "La fenêtre de ce cycle est passée.",
    ovulation: "Ovulation prévue : ",
    estimateNote: "Estimation : pas encore assez de données.",
    byDay: "Probabilité par jour",
    ovulationTag: " · ovulation",
    todayTag: " · aujourd’hui",
  },

  stats: {
    cycle: "Cycle",
    average: "Cycle moyen",
    median: "Cycle médian",
    shortest: "Le plus court",
    longest: "Le plus long",
    averagePeriod: "Durée moyenne des règles",
    regularity: "Régularité",
    notYet: "Pas encore connu",
    regular: (variation) => `Régulier (±${plural(variation, "jour", "jours")})`,
    variable: (variation) => `Irrégulier (±${plural(variation, "jour", "jours")})`,
    counted: "Cycles pris en compte",
    estimateNote: "* Estimation : les vraies valeurs apparaissent après au moins deux débuts de règles enregistrés.",
    history: "Historique des cycles",
    noHistory: "Aucun cycle enregistré pour l’instant.",
    cycleLength: (n) => `Cycle de ${n} jours`,
    ongoing: "En cours",
    bleeding: (n) => `${plural(n, "jour", "jours")} de saignement`,
    noEnd: "fin non indiquée",
    longPressHint: "Appuyez longuement sur un cycle pour le supprimer.",
    deleteTitle: "Supprimer le cycle",
    deleteBody: (date) => `Supprimer le cycle commencé le ${date} ? Cette action est irréversible.`,
  },

  day: {
    period: "Règles",
    futureNote: "Des règles ne peuvent pas commencer à une date future.",
    endedThisDay: "Les saignements sont indiqués comme terminés ce jour-là.",
    endHere: "Indiquer comme dernier jour",
    startHere: "Mes règles ont commencé ce jour-là",
    deleteStart: "Supprimer le début des règles de ce jour",
    deletePeriod: "Supprimer ces règles",
    deleteTitle: "Supprimer le cycle",
    deleteBody: "Supprimer le début des règles enregistré ce jour-là ?",
    flow: "Flux",
    mood: "Humeur",
    symptoms: "Symptômes",
    temperature: "Température basale (°C)",
    temperaturePlaceholder: "36,6",
    note: "Note",
  },

  settings: {
    theme: "Thème",
    themeA11y: (name) => `Thème ${name}`,
    language: "Langue",
    languageAuto: "Automatique",
    languageAutoHint: "En mode automatique, la langue de votre téléphone est utilisée.",
    directionTitle: "Rouvrez l’app",
    directionBody:
      "Le sens de l’affichage (de droite à gauche / de gauche à droite) changera après la fermeture et la réouverture de l’app.",
    insights: "Observations sur le cycle",
    insightsToggle: "Afficher les observations",
    insightsHint:
      "Si vos données sortent des valeurs cliniques, une note s’affiche dans Aujourd’hui et Statistiques. Aucune notification n’est envoyée.",
    lengths: "Durées par défaut",
    lengthsHint: "Laissez vide pour les calculer à partir de vos données.",
    cycleLength: "Durée du cycle (jours)",
    periodLength: "Durée des règles (jours)",
    privacy: "Confidentialité",
    appLock: "Verrouillage de l’app",
    appLockHint: "Le verrouillage de votre téléphone (empreinte, visage ou code) est demandé à l’ouverture de l’app ou au retour.",
    noDeviceLock: "Configurez d’abord un verrouillage d’écran (code, schéma ou empreinte) dans les réglages de votre téléphone.",
    lockPromptOn: "Activer le verrouillage de l’app",
    lockPromptOff: "Désactiver le verrouillage de l’app",
    lockFailed: "Impossible de modifier le verrouillage de l’app.",
    adPrivacy: "Choix de confidentialité publicitaire",
    reminders: "Rappels",
    beforePeriod: "Avant le début des règles",
    off: "Désactivé",
    fertileStart: "Au début de la fenêtre de fertilité",
    remindersHint:
      "Les rappels peuvent apparaître sur l’écran verrouillé. Si vous ne voulez pas que d’autres les voient, masquez le texte : ils ne mentionneront alors jamais les règles ni la fertilité.",
    discreet: "Masquer le texte des rappels",
    reminderTime: "Heure du rappel",
    reminderTimeFree: (time) => `Fixée à ${time} dans la version gratuite.`,
    pill: "Rappel quotidien de pilule",
    pillHint: "Une notification neutre arrive chaque jour à l’heure choisie.",
    pillTime: "Heure de la pilule",
    premiumLocked: "Cette fonctionnalité fait partie de Premium.",
    premiumTitle: "Premium",
    premiumActive: "Premium est actif. Merci !",
    premiumHint: "Sans publicité, partage avec le partenaire, thèmes supplémentaires et rappels avancés.",
    premiumCta: "Passer à Premium",
    devPremium: "Développeur : essayer Premium",
    permissionDenied: "Les notifications ne sont pas autorisées. Autorisez-les pour Döngüm dans les réglages de votre téléphone.",
    data: "Vos données",
    dataHint:
      "Vos données sont enregistrées uniquement sur ce téléphone et jamais envoyées à un serveur. Désinstaller l’app les supprime ; si la sauvegarde de votre téléphone est activée, elles sont restaurées sur un nouveau téléphone.",
    exportData: "Exporter les données",
    exportHint:
      "Enregistrez vos données dans un fichier et envoyez-le vers votre stockage en ligne, votre e-mail ou votre nouveau téléphone. Le fichier n’est pas chiffré et contient des données de santé : gardez-le dans un endroit sûr.",
    exportTitle: "Sauvegarde Döngüm",
    importData: "Restaurer depuis un fichier",
    importTitle: "Restaurer cette sauvegarde ?",
    importBody: (cycles, logs) =>
      `Les données de ce téléphone seront supprimées et remplacées par ${cycles} cycles et ${logs} entrées quotidiennes du fichier. Cette action est irréversible.`,
    importConfirm: "Restaurer",
    importDone: (cycles, logs) => `${cycles} cycles et ${logs} entrées quotidiennes restaurés.`,
    deleteAll: "Supprimer toutes les données",
    deleteAllBody: "Toutes les données de cycles et quotidiennes de ce téléphone seront définitivement supprimées. Cette action est irréversible.",
  },

  pastPeriod: {
    title: "Ajouter des règles passées",
    intro:
      "Ajoutez les règles dont vous vous souvenez. Touchez le premier jour, puis le dernier. Pour un seul jour, touchez deux fois le même jour.",
    pickStart: "Touchez le premier jour.",
    pickEnd: "Touchez maintenant le dernier jour.",
    save: "Enregistrer",
    saved: "Ajouté. Vous pouvez en ajouter d’autres si vous le souhaitez.",
    existing: "Règles enregistrées",
    selected: "Sélection",
  },

  lock: {
    prompt: "Déverrouiller Döngüm",
    locked: "Vos données sont verrouillées.",
    unlock: "Déverrouiller",
  },

  notifications: {
    channel: "Rappels",
    period: "Un jour approche dans votre calendrier.",
    fertile: "Quelque chose de nouveau commence aujourd’hui dans votre calendrier.",
    pill: "C’est l’heure de votre rappel quotidien.",
    periodSoon: (days) => `Vos règles sont prévues dans ${plural(days, "jour", "jours")} (estimation).`,
    fertileToday: "Votre fenêtre de fertilité commence aujourd’hui (estimation).",
  },

  premium: {
    title: "Döngüm Premium",
    subtitle: "Suivez votre cycle sans publicité et partagez-le avec votre partenaire.",
    features: [
      { title: "Sans publicité", body: "Vous ne verrez de publicité sur aucun écran." },
      {
        title: "Partage avec le partenaire",
        body: "Votre partenaire suit votre cycle sur son propre téléphone ; vous décidez de ce qui est partagé. Si l’un de vous a Premium, c’est débloqué pour les deux. (Bientôt)",
      },
      { title: "Thèmes supplémentaires", body: "Aurore et de nouveaux thèmes au fil des sorties." },
      { title: "Rappels avancés", body: "Choisissez l’heure de vos rappels et programmez un rappel quotidien de pilule." },
    ],
    monthly: "Mensuel",
    yearly: "Annuel",
    bestValue: "Meilleur prix",
    priceFromStore: "Prix affiché dans la boutique",
    trial: "Les 7 premiers jours sont gratuits. Annulez avant la fin de l’essai et vous ne serez pas facturée.",
    subscribe: "Essayer 7 jours gratuits",
    comingSoon: "Les achats seront ouverts une fois l’app publiée dans la boutique.",
    restore: "Restaurer les achats",
    terms:
      "Votre abonnement se renouvelle automatiquement à la fin de chaque période jusqu’à résiliation. Résiliez à tout moment dans les réglages d’abonnement de votre boutique.",
    active: "Premium est actif. Toutes les fonctionnalités sont débloquées.",
  },
};
