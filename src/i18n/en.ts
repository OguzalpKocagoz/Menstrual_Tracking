import type { Messages } from "./tr";

/** English. Yapı `tr.ts` ile birebir aynı olmak zorunda (bkz. `Messages`). */

const plural = (n: number, one: string, other: string) => `${n} ${n === 1 ? one : other}`;

export const en: Messages = {
  common: {
    appName: "Döngüm",
    cancel: "Cancel",
    yes: "Yes",
    delete: "Delete",
    save: "Save",
    saved: "Saved.",
    retry: "Try again",
    edit: "Edit",
    days: (n) => plural(n, "day", "days"),
  },

  dates: {
    months: [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ],
    weekdaysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    long: (day, month, year) => `${month} ${day}, ${year}`,
    short: (day, month) => `${month.slice(0, 3)} ${day}`,
    monthYear: (month, year) => `${month} ${year}`,
    time: (hour) => `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`,
    relative: (days) => {
      if (days === 0) return "today";
      if (days === 1) return "tomorrow";
      if (days === -1) return "yesterday";
      if (days > 1) return `in ${plural(days, "day", "days")}`;
      return `${plural(Math.abs(days), "day", "days")} ago`;
    },
  },

  errors: {
    unexpected: "Something went wrong.",
    loadFailed: "Couldn't load your data.",
    saveFailed: "Couldn't save.",
    invalidDate: "Invalid date.",
    cycleNotFound: "Cycle not found.",
    noCycleToEnd: "There's no cycle to end.",
    futureStart: "A period can't start on a future date.",
    endBeforeStart: "The period can't end before it starts.",
    periodTooLong: (max) => `A period can't be longer than ${max} days.`,
    invalidFlow: "Invalid flow intensity.",
    invalidMood: "Invalid mood.",
    temperatureRange: "Temperature must be between 34 and 43 °C.",
    invalidBackup: "This file isn't a valid Döngüm backup or it's damaged. Your entries were not changed.",
    periodOverlap: "These dates overlap with another period you've logged.",
    tooSoon: "A new period can start at least 15 days after the previous one began. If you're still bleeding, move the previous period's last day here instead.",
    lengthRange: (field, min, max) =>
      `${field === "cycleLength" ? "Cycle length" : "Period length"} must be between ${min} and ${max} days.`,
  },

  labels: {
    flow: {
      spotting: "Spotting",
      light: "Light",
      medium: "Medium",
      heavy: "Heavy",
    },
    mood: {
      great: "Great",
      good: "Good",
      neutral: "Okay",
      low: "Low",
      irritable: "Irritable",
      anxious: "Anxious",
    },
    symptom: {
      cramps: "Cramps",
      headache: "Headache",
      bloating: "Bloating",
      backache: "Back pain",
      tender_breasts: "Tender breasts",
      acne: "Acne",
      fatigue: "Fatigue",
      nausea: "Nausea",
      insomnia: "Insomnia",
      cravings: "Cravings",
    },
    phase: {
      menstrual: "Menstruation",
      follicular: "Follicular phase",
      ovulation: "Ovulation",
      luteal: "Luteal phase",
    },
    phaseAlias: {
      menstrual: "Period",
      follicular: null,
      ovulation: null,
      luteal: null,
    },
    fertility: {
      peak: "Peak",
      high: "High",
      medium: "Medium",
      low: "Low",
      none: "Very low",
    },
    confidence: {
      high: "High",
      medium: "Medium",
      low: "Low",
    },
    theme: {
      rose: "Rose",
      bloom: "Lavender",
      ocean: "Ocean",
      forest: "Forest",
      aurora: "Aurora",
    },
  },

  tabs: {
    today: "Today",
    calendar: "Calendar",
    fertility: "Fertility",
    stats: "Insights",
    settings: "Settings",
    day: "Day",
  },

  disclaimer:
    "Döngüm is for personal tracking only and is not a substitute for medical advice, diagnosis or " +
    "treatment. Predictions are estimates based on your past entries and must not be used as a method " +
    "of birth control. Talk to a doctor about decisions regarding your health.",

  contraception:
    "This is an estimate; the actual day of ovulation shifts from cycle to cycle. Do not use it for birth control.",

  insights: {
    title: "Cycle observations",
    intro: "Your recent entries were compared with published clinical ranges. This is not a diagnosis.",
    noRecentPeriod: {
      title: "No period logged for a long time",
      body: (days) =>
        `It's been ${days} days since your last period started. Going three months without a period is one of the situations guidelines recommend having checked.`,
    },
    irregular: {
      title: "Your cycle length varies a lot",
      body: (shortest, longest, cycles) =>
        `Over your last ${cycles} cycles, the shortest was ${shortest} and the longest ${longest} days (a ${longest - shortest}-day difference). In adults this difference usually stays within 7–9 days.`,
    },
    frequent: {
      title: "Some of your cycles are short",
      body: (count, cycles) =>
        `${count} of your last ${cycles} cycles were shorter than 24 days. In adults a cycle usually lasts 24–38 days.`,
    },
    infrequent: {
      title: "Some of your cycles are long",
      body: (count, cycles) =>
        `${count} of your last ${cycles} cycles were longer than 38 days. In adults a cycle usually lasts 24–38 days.`,
    },
    prolongedBleeding: {
      title: "Your bleeding sometimes lasts long",
      body: (count, periods) =>
        `In ${count} of your last ${periods} periods, bleeding lasted longer than 8 days. Bleeding usually lasts no more than 8 days.`,
    },
    sourceFigo: "Source: FIGO 2018, normal menstrual parameters for adults",
    sourceAcog: "Source: ACOG Committee Opinion No. 651",
    advice:
      "If your entries are correct, we suggest talking to a doctor about this. If you forgot to log a period or entered a wrong date, this observation may be wrong, so check your entries first.",
    howDecided: "Ranges and sources",
  },

  method: {
    title: "How is the prediction calculated?",
    methodTitle: "Method",
    steps: [
      "Next period: the median length of your last 6 cycles is added to the start of your last period. The median is less affected by a single unusual cycle than the average.",
      "Range: one standard deviation of your recent cycles (at least 1, at most 10 days). About two thirds of cycles fall within this range.",
      "Ovulation: counted 14 days back from the next period. The phase before a period (luteal phase) is fairly constant from person to person.",
      "Fertile window: from 5 days before to 1 day after ovulation. Sperm can survive for up to 5 days.",
      "Gaps shorter than 15 or longer than 60 days are treated as logging mistakes and left out.",
    ],
    yourDataTitle: "Your data",
    cyclesUsed: "Cycles used",
    median: "Median cycle",
    range: "Shortest – longest",
    variation: "Standard deviation",
    confidence: "Confidence",
    noData: "No cycle length measured yet; an average 28-day cycle is assumed.",
    accuracyTitle: "Accuracy of past predictions",
    accuracyBody: (count, error) => `Your last ${count} predictions were off by ${error} days on average.`,
    biasLate: (days) => `Your period usually comes ${days} days after the prediction.`,
    biasEarly: (days) => `Your period usually comes ${days} days before the prediction.`,
    accuracyNone:
      "Not enough predictions to measure yet. When you log the start of a period, the prediction shown that day is saved and compared with the actual date.",
    limitsTitle: "Limitations",
    limitsBody:
      "This is a calendar method: it only looks at past cycle lengths. It can't account for stress, illness, medication, birth control or breastfeeding. The ovulation day is an estimate, not a measurement, and must not be used for birth control.",
    thresholdsTitle: "Ranges used for observations",
    thresholdsBody:
      "In adults, a normal cycle is 24–38 days, the difference between the shortest and longest cycle is 7–9 days depending on age, and bleeding lasts at most 8 days (FIGO 2018). In teens cycles can range from 21 to 45 days (ACOG). Because we don't know your age, observations use the wider end of these ranges, wait for at least 3 cycles and never alert on a single unusual cycle.",
    sourcesTitle: "Sources",
  },

  partner: {
    title: "Partner",
    unavailable: "Partner sharing is coming soon.",
    intro:
      "Share your cycle with your partner: they see your cycle day, upcoming period range and fertile window in Döngüm on their own phone.",
    privacyTitle: "Privacy",
    privacyBody:
      "The shared summary is encrypted on your phone; the key exists only in the invite code. Our server can't read your data. Your notes, temperature and flow are never shared. You can disconnect at any time.",
    ownerTitle: "Share your cycle",
    invite: "Invite your partner",
    waiting: "Waiting for your partner to accept the invite.",
    connected: "Your partner is connected. Your summary updates automatically.",
    statusUnknown: "Can't check the connection right now.",
    sendInvite: "Send invite code",
    inviteMessage: (code) =>
      `I'd like to share my cycle with you in Döngüm. In the app, go to Settings → Partner → "I have an invite code" and paste this code:\n\n${code}`,
    inviteHint:
      "Only send the code to your partner: anyone with the code could see your summary. Creating a new invite makes the old code invalid.",
    newInvite: "Create a new invite code",
    shareMood: "Also share today's mood and symptoms",
    stop: "Stop sharing",
    stopTitle: "Stop sharing?",
    stopBody: "Your partner will no longer see your cycle and the encrypted summary on the server is deleted.",
    followTitle: "Your partner's cycle",
    joinPrompt: "If your partner sent you an invite code, paste it here.",
    codeLabel: "Invite code",
    join: "Connect",
    leave: "Disconnect",
    leaveTitle: "Disconnect?",
    leaveBody: "You'll no longer see your partner's cycle. Reconnecting requires a new invite code.",
    noSnapshot: "Your partner hasn't shared a summary yet.",
    unreadable: "This summary comes from a newer version; update the app to see it.",
    updated: (date) => `Last updated: ${date}`,
    cycleDay: (n) => `Cycle day ${n}`,
    onPeriod: "On their period now",
    nextPeriod: "Next period",
    fertile: "Fertile window",
    ovulation: "Predicted ovulation: ",
    mood: "Today's mood: ",
    symptoms: "Today's symptoms: ",
    serverTitle: "My data on the server",
    serverBody:
      "For partner sharing the server keeps only an anonymous device ID and the encrypted summary; no name, email or readable health data.",
    deleteServer: "Delete my data on the server",
    deleteServerTitle: "Delete your data on the server?",
    deleteServerBody:
      "Sharing and connections end and the encrypted data on the server is permanently deleted. Entries on your phone are not affected.",
    todayTitle: "Your partner",
    settingsHint: "Share your cycle with your partner, end-to-end encrypted, or follow your partner's cycle.",
    open: "Partner settings",
    errors: {
      notConfigured: "Partner sharing is coming soon.",
      network: "Couldn't reach the server. Check your internet connection.",
      invalidInvite: "This invite code is invalid or no longer usable.",
      alreadyJoined: "Another phone already used this invite. Ask your partner for a new code.",
      ownInvite: "You can't connect to your own invite.",
      gone: "This share no longer exists.",
      unauthorized: "Couldn't refresh your session. Try again later.",
      rateLimited: "Too many attempts. Try again in a little while.",
      unknown: "Something went wrong. Try again later.",
    },
  },

  welcome: {
    tagline: "Track your cycle and see your next period coming.",
    localData:
      "Your entries are stored only on this phone. You don't need an account and your data is never sent to a server.",
    understood: "I have read and understood this.",
    start: "Get started",
  },

  ring: {
    cycleDay: (n) => `Day ${n}`,
  },

  phaseStrip: {
    day: (n) => `Day ${n}`,
    range: (from, to) => `Days ${from}–${to}`,
  },

  today: {
    endedToday: "Your period ended today",
    onPeriod: "You're on your period",
    noData: "No entries yet",
    noDataHint: "Log your first period",
    daysUntil: (n) => `${plural(n, "day", "days")} until your period`,
    dueToday: "Your period is due today",
    late: (n) => `Your period is ${plural(n, "day", "days")} late`,
    endMarkedToday: "You marked today as the last day.",
    undo: "Undo",
    stillBleedingHint: "Still bleeding? You can move the last day to today.",
    periodEnded: "My period ended",
    periodStarted: "My period started",
    nextPeriod: "Next period",
    estimateNote: "Estimate: accuracy improves as you log more cycles.",
    mostLikely: (date) => `Most likely: ${date}`,
    confidenceLine: (level, cycles, spread) =>
      `Confidence: ${level} · based on ${plural(cycles, "cycle", "cycles")}, ±${plural(spread, "day", "days")}`,
    variableNote: "Your cycles vary a lot, so the range is wide and the prediction is less reliable.",
    howCalculated: "How is this calculated?",
    insightsTeaser: (count) => `Your entries show ${plural(count, "observation", "observations")} worth a look.`,
    seeInsights: "See observations",
    phases: "Cycle phases",
    todayLog: "Today's log",
    flowLine: (value) => `Flow: ${value}`,
    moodLine: (value) => `Mood: ${value}`,
    symptomsLine: (value) => `Symptoms: ${value}`,
    temperatureLine: (value) => `Basal temperature: ${value} °C`,
    noLog: "Nothing logged today.",
    addLog: "Add entry",
    addPastHint: "Adding your past periods makes predictions more accurate right away.",
  },

  calendar: {
    previousMonth: "Previous month",
    nextMonth: "Next month",
    legendPeriod: "Period (logged)",
    legendPredicted: "Predicted period",
    legendFertile: "Fertile window",
    legendOvulation: "Predicted ovulation",
    tapHint: "Tap a day to add an entry.",
  },

  fertility: {
    needPeriod: "Log the start of a period first to predict your fertile window.",
    window: "Fertile window",
    opensIn: (days) =>
      days === 1 ? "The window opens tomorrow." : `The window opens in ${plural(days, "day", "days")}.`,
    inWindow: "You're in your fertile window now.",
    passed: "This cycle's window has passed.",
    ovulation: "Predicted ovulation: ",
    estimateNote: "Estimate: not enough entries yet.",
    byDay: "Chance by day",
    ovulationTag: " · ovulation",
    todayTag: " · today",
  },

  stats: {
    cycle: "Cycle",
    average: "Average cycle",
    median: "Median cycle",
    shortest: "Shortest",
    longest: "Longest",
    averagePeriod: "Average period length",
    regularity: "Regularity",
    notYet: "Not known yet",
    regular: (variation) => `Regular (±${plural(variation, "day", "days")})`,
    variable: (variation) => `Irregular (±${plural(variation, "day", "days")})`,
    counted: "Cycles counted",
    estimateNote: "* Estimate: real values appear once you've logged at least two period starts.",
    history: "Cycle history",
    noHistory: "No cycles logged yet.",
    cycleLength: (n) => `${n}-day cycle`,
    ongoing: "Ongoing",
    bleeding: (n) => `${plural(n, "day", "days")} of bleeding`,
    noEnd: "end not marked",
    longPressHint: "Press and hold a cycle to delete it.",
    deleteTitle: "Delete cycle",
    deleteBody: (date) => `Delete the cycle that started on ${date}? This can't be undone.`,
  },

  day: {
    period: "Period",
    futureNote: "A period can't start on a future date.",
    endedThisDay: "Bleeding is marked as ending on this day.",
    endHere: "Set this as the last day",
    startHere: "My period started this day",
    deleteStart: "Delete the period start on this day",
    deletePeriod: "Delete this period",
    deleteTitle: "Delete cycle",
    deleteBody: "Delete the period start logged on this day?",
    flow: "Flow",
    mood: "Mood",
    symptoms: "Symptoms",
    temperature: "Basal temperature (°C)",
    temperaturePlaceholder: "36.6",
    note: "Note",
  },

  settings: {
    theme: "Theme",
    themeA11y: (name) => `${name} theme`,
    language: "Language",
    languageAuto: "Automatic",
    languageAutoHint: "When set to automatic, your phone's language is used.",
    directionTitle: "Reopen the app",
    directionBody:
      "The layout direction (right-to-left / left-to-right) will change after you close and reopen the app.",
    insights: "Cycle observations",
    insightsToggle: "Show observations",
    insightsHint:
      "If your entries fall outside clinical ranges, you'll see a note on the Today and Insights screens. No notifications are sent.",
    lengths: "Default lengths",
    lengthsHint: "Leave empty to calculate them from your entries.",
    cycleLength: "Cycle length (days)",
    periodLength: "Period length (days)",
    privacy: "Privacy",
    appLock: "App lock",
    appLockHint: "Your phone's lock (fingerprint, face or PIN) is required when you open or return to the app.",
    noDeviceLock: "Set up a screen lock (PIN, pattern or fingerprint) in your phone's settings first.",
    lockPromptOn: "Turn on app lock",
    lockPromptOff: "Turn off app lock",
    lockFailed: "Couldn't change the app lock.",
    adPrivacy: "Ad privacy choices",
    reminders: "Reminders",
    beforePeriod: "Before your period starts",
    off: "Off",
    fertileStart: "When the fertile window starts",
    remindersHint:
      "Reminders can appear on the lock screen. If you don't want others to see them, hide the text: reminders then never mention periods or fertility.",
    discreet: "Hide reminder text",
    reminderTime: "Reminder time",
    reminderTimeFree: (time) => `Fixed at ${time} in the free version.`,
    pill: "Daily pill reminder",
    pillHint: "A neutral notification arrives every day at the time you choose.",
    pillTime: "Pill time",
    premiumLocked: "This feature is part of Premium.",
    premiumTitle: "Premium",
    premiumActive: "Premium is active. Thank you!",
    premiumHint: "No ads, partner sharing, extra themes and advanced reminders.",
    premiumCta: "Get Premium",
    devPremium: "Developer: try Premium",
    permissionDenied: "Notifications aren't allowed. Allow notifications for Döngüm in your phone's settings.",
    data: "Your data",
    dataHint:
      "Your entries are stored only on this phone and never sent to a server. Uninstalling the app deletes them; if your phone's automatic backup is on, they're restored on a new phone.",
    exportData: "Export entries",
    exportHint:
      "Save your entries to a file and send it to your cloud storage, your email or your new phone. The file is not encrypted and contains health information, so keep it somewhere you trust.",
    exportTitle: "Döngüm backup",
    importData: "Restore from file",
    importTitle: "Restore this backup?",
    importBody: (cycles, logs) =>
      `The entries on this phone will be deleted and replaced with ${cycles} cycles and ${logs} daily entries from the file. This can't be undone.`,
    importConfirm: "Restore",
    importDone: (cycles, logs) => `Restored ${cycles} cycles and ${logs} daily entries.`,
    deleteAll: "Delete all entries",
    deleteAllBody: "All cycle and daily entries on this phone will be permanently deleted. This can't be undone.",
  },

  pastPeriod: {
    title: "Add a past period",
    intro:
      "Add periods you remember. Tap the day it started, then the day it ended. For a one-day period, tap the same day twice.",
    pickStart: "Tap the day it started.",
    pickEnd: "Now tap the day it ended.",
    save: "Save",
    saved: "Added. You can add another one if you like.",
    existing: "Logged period",
    selected: "Selected",
  },

  lock: {
    prompt: "Unlock Döngüm",
    locked: "Your entries are locked.",
    unlock: "Unlock",
  },

  notifications: {
    channel: "Reminders",
    period: "There's an upcoming day in your calendar.",
    fertile: "Something new starts in your calendar today.",
    pill: "Time for your daily reminder.",
    periodSoon: (days) => `Your period is due in ${plural(days, "day", "days")} (estimate).`,
    fertileToday: "Your fertile window starts today (estimate).",
  },

  premium: {
    title: "Döngüm Premium",
    subtitle: "Track your cycle without ads and share it with your partner.",
    features: [
      { title: "No ads", body: "You won't see ads on any screen." },
      {
        title: "Partner sharing",
        body: "Your partner follows your cycle on their own phone; you decide what's shared. If either of you has Premium, it's unlocked for both. (Coming soon)",
      },
      { title: "Extra themes", body: "Aurora and new themes as they arrive." },
      { title: "Advanced reminders", body: "Choose your reminder time and set a daily pill reminder." },
    ],
    monthly: "Monthly",
    yearly: "Yearly",
    bestValue: "Best value",
    priceFromStore: "Price shown in the app store",
    trial: "First 7 days free. Cancel before the trial ends and you won't be charged.",
    subscribe: "Try 7 days free",
    comingSoon: "Purchases open once the app is live in the store.",
    restore: "Restore purchases",
    terms:
      "Your subscription renews automatically at the end of each period until you cancel. Cancel anytime in your app store's subscription settings.",
    active: "Premium is active. Every feature is unlocked.",
  },
};
