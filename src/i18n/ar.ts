import type { Messages } from "./tr";

/**
 * العربية. Yapı `tr.ts` ile birebir aynı olmak zorunda (bkz. `Messages`).
 *
 * Arapçada sayıya göre altı çoğul biçimi vardır; burada uygulamada geçen
 * aralıklar için yeterli olan dört biçim kullanılır: 1 (tekil), 2 (ikil),
 * 3–10 (çoğul), 11–99 (tekil, tenvinli). Rakamlar Batı rakamı kalır.
 */
type Forms = readonly [singular: string, dual: string, plural: string, accusative: string];

function count(n: number, [singular, dual, plural, accusative]: Forms): string {
  if (n === 1) return `${singular} واحد`;
  if (n === 2) return dual;
  const rest = n % 100;
  if (rest >= 3 && rest <= 10) return `${n} ${plural}`;
  if (rest >= 11 && rest <= 99) return `${n} ${accusative}`;
  return `${n} ${singular}`;
}

const DAY: Forms = ["يوم", "يومان", "أيام", "يومًا"];
const CYCLE: Forms = ["دورة", "دورتان", "دورات", "دورة"];
const days = (n: number) => (n === 1 ? "يوم واحد" : count(n, DAY));
const cycles = (n: number) => (n === 1 ? "دورة واحدة" : count(n, CYCLE));

export const ar: Messages = {
  common: {
    appName: "Döngüm",
    cancel: "إلغاء",
    yes: "نعم",
    delete: "حذف",
    save: "حفظ",
    saved: "تم الحفظ.",
    retry: "إعادة المحاولة",
    edit: "تعديل",
    days,
  },

  dates: {
    months: [
      "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
      "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر",
    ],
    weekdaysShort: ["إثن", "ثلا", "أرب", "خمي", "جمع", "سبت", "أحد"],
    long: (day, month, year) => `${day} ${month} ${year}`,
    short: (day, month) => `${day} ${month}`,
    monthYear: (month, year) => `${month} ${year}`,
    time: (hour) => `${String(hour).padStart(2, "0")}:00`,
    relative: (value) => {
      if (value === 0) return "اليوم";
      if (value === 1) return "غدًا";
      if (value === -1) return "أمس";
      if (value > 1) return `بعد ${days(value)}`;
      return `قبل ${days(Math.abs(value))}`;
    },
  },

  errors: {
    unexpected: "حدث خطأ ما.",
    loadFailed: "تعذّر تحميل بياناتك.",
    saveFailed: "تعذّر الحفظ.",
    invalidDate: "تاريخ غير صالح.",
    cycleNotFound: "لم يتم العثور على الدورة.",
    noCycleToEnd: "لا توجد دورة لإنهائها.",
    futureStart: "لا يمكن أن تبدأ الدورة الشهرية في تاريخ مستقبلي.",
    endBeforeStart: "لا يمكن أن تنتهي الدورة الشهرية قبل أن تبدأ.",
    periodTooLong: (max) => `لا يمكن أن تستمر الدورة الشهرية أكثر من ${days(max)}.`,
    invalidFlow: "شدة نزول الدم غير صالحة.",
    invalidMood: "حالة مزاجية غير صالحة.",
    temperatureRange: "يجب أن تكون الحرارة بين 34 و43 °C.",
    invalidBackup: "هذا الملف ليس نسخة احتياطية صالحة من Döngüm أو أنه تالف. لم يتم تغيير بياناتك.",
    lengthRange: (field, min, max) =>
      `يجب أن يكون ${field === "cycleLength" ? "طول الدورة" : "طول الحيض"} بين ${min} و${max} يومًا.`,
  },

  labels: {
    flow: {
      spotting: "تبقيع",
      light: "خفيف",
      medium: "متوسط",
      heavy: "غزير",
    },
    mood: {
      great: "رائع",
      good: "جيد",
      neutral: "عادي",
      low: "حزينة",
      irritable: "عصبية",
      anxious: "قلقة",
    },
    symptom: {
      cramps: "تقلصات",
      headache: "صداع",
      bloating: "انتفاخ",
      backache: "ألم الظهر",
      tender_breasts: "ألم الثدي",
      acne: "حب الشباب",
      fatigue: "تعب",
      nausea: "غثيان",
      insomnia: "أرق",
      cravings: "رغبة في الأكل",
    },
    phase: {
      menstrual: "الحيض",
      follicular: "المرحلة الجريبية",
      ovulation: "الإباضة",
      luteal: "المرحلة الأصفرية",
    },
    phaseAlias: {
      menstrual: "الدورة",
      follicular: null,
      ovulation: null,
      luteal: null,
    },
    fertility: {
      peak: "الذروة",
      high: "مرتفعة",
      medium: "متوسطة",
      low: "منخفضة",
      none: "منخفضة جدًا",
    },
    confidence: {
      high: "مرتفعة",
      medium: "متوسطة",
      low: "منخفضة",
    },
    theme: {
      rose: "وردي",
      bloom: "خزامى",
      ocean: "محيط",
      forest: "غابة",
      aurora: "شفق",
    },
  },

  tabs: {
    today: "اليوم",
    calendar: "التقويم",
    fertility: "الخصوبة",
    stats: "الإحصاءات",
    settings: "الإعدادات",
    day: "اليوم",
  },

  disclaimer:
    "تطبيق Döngüm للمتابعة الشخصية فقط، ولا يغني عن الاستشارة أو التشخيص أو العلاج الطبي. " +
    "التوقعات تقديرات مبنية على بياناتك السابقة، ولا يجوز استخدامها وسيلةً لمنع الحمل. " +
    "استشيري طبيبًا في القرارات المتعلقة بصحتك.",

  contraception:
    "هذا تقدير؛ يتغير يوم الإباضة الفعلي من دورة إلى أخرى. لا تستخدميه وسيلةً لمنع الحمل.",

  insights: {
    title: "ملاحظات حول الدورة",
    intro: "تمت مقارنة بياناتك الأخيرة بنطاقات سريرية منشورة. هذا ليس تشخيصًا.",
    noRecentPeriod: {
      title: "لم تُسجَّل دورة منذ مدة طويلة",
      body: (value) =>
        `مرّ ${days(value)} منذ بداية آخر دورة لك. انقطاع الدورة لمدة ثلاثة أشهر من الحالات التي توصي الإرشادات الطبية بفحصها.`,
    },
    irregular: {
      title: "طول دورتك يتغير كثيرًا",
      body: (shortest, longest, count) =>
        `في آخر ${cycles(count)}، كانت أقصر دورة ${days(shortest)} وأطولها ${days(longest)} (بفارق ${days(longest - shortest)}). لدى البالغات يبقى هذا الفارق عادةً في حدود 7–9 أيام.`,
    },
    frequent: {
      title: "بعض دوراتك قصيرة",
      body: (shortCount, count) =>
        `${shortCount} من آخر ${cycles(count)} كانت أقصر من 24 يومًا. لدى البالغات تستمر الدورة عادةً بين 24 و38 يومًا.`,
    },
    infrequent: {
      title: "بعض دوراتك طويلة",
      body: (longCount, count) =>
        `${longCount} من آخر ${cycles(count)} كانت أطول من 38 يومًا. لدى البالغات تستمر الدورة عادةً بين 24 و38 يومًا.`,
    },
    prolongedBleeding: {
      title: "يستمر النزيف أحيانًا مدة طويلة",
      body: (longCount, periods) =>
        `في ${longCount} من آخر ${periods} دورات شهرية، استمر النزيف أكثر من 8 أيام. عادةً لا يستمر النزيف أكثر من 8 أيام.`,
    },
    sourceFigo: "المصدر: FIGO 2018، المعايير الطبيعية للدورة الشهرية لدى البالغات",
    sourceAcog: "المصدر: ACOG Committee Opinion رقم 651",
    advice:
      "إذا كانت بياناتك صحيحة، ننصحك بالتحدث مع طبيب بهذا الشأن. إذا نسيتِ تسجيل دورة أو أدخلتِ تاريخًا خاطئًا، فقد تكون هذه الملاحظة غير صحيحة؛ راجعي بياناتك أولًا.",
    howDecided: "النطاقات والمصادر",
  },

  method: {
    title: "كيف يُحسب التوقع؟",
    methodTitle: "الطريقة",
    steps: [
      "الدورة التالية: يُضاف وسيط آخر 6 دورات إلى تاريخ بداية آخر دورة. يتأثر الوسيط بدورة غير معتادة أقل من تأثر المتوسط.",
      "النطاق: انحراف معياري واحد لدوراتك الأخيرة (يوم واحد على الأقل و10 أيام على الأكثر). يقع نحو ثلثي الدورات ضمن هذا النطاق.",
      "الإباضة: تُحسب 14 يومًا رجوعًا من الدورة التالية. المرحلة التي تسبق الدورة (المرحلة الأصفرية) ثابتة إلى حد كبير بين النساء.",
      "نافذة الخصوبة: من 5 أيام قبل الإباضة إلى يوم واحد بعدها. يمكن أن تعيش الحيوانات المنوية حتى 5 أيام.",
      "تُعدّ الفترات الأقصر من 15 يومًا أو الأطول من 60 يومًا أخطاء في التسجيل وتُستبعد.",
    ],
    yourDataTitle: "بياناتك",
    cyclesUsed: "الدورات المستخدمة",
    median: "الدورة الوسيطة",
    range: "الأقصر – الأطول",
    variation: "الانحراف المعياري",
    confidence: "الموثوقية",
    noData: "لم يُقَس طول أي دورة بعد؛ يُفترض متوسط دورة من 28 يومًا.",
    accuracyTitle: "دقة التوقعات السابقة",
    accuracyBody: (count, error) => `ابتعدت آخر ${count} توقعات عن الموعد الفعلي بمتوسط ${error} يوم.`,
    biasLate: (value) => `عادةً تأتي دورتك بعد التوقع بمقدار ${value} يوم.`,
    biasEarly: (value) => `عادةً تأتي دورتك قبل التوقع بمقدار ${value} يوم.`,
    accuracyNone:
      "لا توجد توقعات كافية لقياس الدقة بعد. عند تسجيل بداية دورة، يُحفظ التوقع المعروض في ذلك اليوم ويُقارن بالتاريخ الفعلي.",
    limitsTitle: "القيود",
    limitsBody:
      "هذه طريقة تقويمية: تعتمد فقط على أطوال دوراتك السابقة. لا يمكنها مراعاة التوتر أو المرض أو الأدوية أو وسائل منع الحمل أو الرضاعة. يوم الإباضة تقدير وليس قياسًا، ولا يجوز استخدامه لمنع الحمل.",
    thresholdsTitle: "النطاقات المستخدمة في الملاحظات",
    thresholdsBody:
      "لدى البالغات تستمر الدورة الطبيعية بين 24 و38 يومًا، والفرق بين أقصر دورة وأطولها 7–9 أيام حسب العمر، ويستمر النزيف 8 أيام على الأكثر (FIGO 2018). لدى المراهقات قد تتراوح الدورة بين 21 و45 يومًا (ACOG). ولأننا لا نعرف عمرك، تستخدم الملاحظات الحدود الأوسع لهذه النطاقات، وتنتظر 3 دورات على الأقل، ولا تنبّه أبدًا بسبب دورة واحدة غير معتادة.",
    sourcesTitle: "المصادر",
  },

  partner: {
    title: "الشريك",
    unavailable: "المشاركة مع الشريك قريبًا.",
    intro:
      "شاركي دورتك مع شريكك: يرى يوم دورتك وموعد دورتك التالية ونافذة خصوبتك في Döngüm على هاتفه.",
    privacyTitle: "الخصوصية",
    privacyBody:
      "يُشفَّر الملخص المُشارَك على هاتفك، والمفتاح موجود فقط في رمز الدعوة. لا يستطيع خادمنا قراءة بياناتك. لا تتم مشاركة ملاحظاتك أو حرارتك أو شدة النزيف أبدًا. يمكنك قطع الاتصال في أي وقت.",
    ownerTitle: "شاركي دورتك",
    invite: "ادعي شريكك",
    waiting: "بانتظار قبول شريكك للدعوة.",
    connected: "شريكك متصل. يتم تحديث ملخصك تلقائيًا.",
    statusUnknown: "تعذّر التحقق من الاتصال الآن.",
    sendInvite: "إرسال رمز الدعوة",
    inviteMessage: (code) =>
      `أريد مشاركة دورتي معك في Döngüm. في التطبيق، اذهب إلى الإعدادات ← الشريك ← "لديّ رمز دعوة" والصق هذا الرمز:\n\n${code}`,
    inviteHint:
      "أرسلي الرمز إلى شريكك فقط: أي شخص لديه الرمز يمكنه رؤية ملخصك. إنشاء دعوة جديدة يُبطل الرمز القديم.",
    newInvite: "إنشاء رمز دعوة جديد",
    shareMood: "مشاركة مزاجي وأعراضي اليوم أيضًا",
    stop: "إيقاف المشاركة",
    stopTitle: "إيقاف المشاركة؟",
    stopBody: "لن يرى شريكك دورتك بعد الآن، وسيُحذف الملخص المشفّر من الخادم.",
    followTitle: "دورة شريكتك",
    joinPrompt: "إذا أرسلت لك شريكتك رمز دعوة، الصقه هنا.",
    codeLabel: "رمز الدعوة",
    join: "اتصال",
    leave: "قطع الاتصال",
    leaveTitle: "قطع الاتصال؟",
    leaveBody: "لن ترى دورة شريكتك بعد الآن. لإعادة الاتصال ستحتاج إلى رمز دعوة جديد.",
    noSnapshot: "لم تشارك شريكتك أي ملخص بعد.",
    unreadable: "هذا الملخص من إصدار أحدث؛ حدّث التطبيق لرؤيته.",
    updated: (date) => `آخر تحديث: ${date}`,
    cycleDay: (n) => `اليوم ${n} من الدورة`,
    onPeriod: "في فترة الحيض الآن",
    nextPeriod: "الدورة التالية",
    fertile: "نافذة الخصوبة",
    ovulation: "الإباضة المتوقعة: ",
    mood: "مزاج اليوم: ",
    symptoms: "أعراض اليوم: ",
    serverTitle: "بياناتي على الخادم",
    serverBody:
      "من أجل المشاركة، لا يحتفظ الخادم إلا بمعرّف مجهول للجهاز وبالملخص المشفّر؛ لا اسم ولا بريد إلكتروني ولا بيانات صحية مقروءة.",
    deleteServer: "حذف بياناتي من الخادم",
    deleteServerTitle: "حذف بياناتك من الخادم؟",
    deleteServerBody:
      "تنتهي المشاركات والاتصالات وتُحذف البيانات المشفّرة على الخادم نهائيًا. لا تتأثر البيانات على هاتفك.",
    todayTitle: "شريكتك",
    settingsHint: "شاركي دورتك مع شريكك بتشفير تام بين الطرفين، أو تابع دورة شريكتك.",
    open: "إعدادات الشريك",
    errors: {
      notConfigured: "المشاركة مع الشريك قريبًا.",
      network: "تعذّر الوصول إلى الخادم. تحقق من اتصالك بالإنترنت.",
      invalidInvite: "رمز الدعوة هذا غير صالح أو لم يعد قابلًا للاستخدام.",
      alreadyJoined: "استخدم هاتف آخر هذه الدعوة بالفعل. اطلب رمزًا جديدًا.",
      ownInvite: "لا يمكنك الاتصال بدعوتك الخاصة.",
      gone: "هذه المشاركة لم تعد موجودة.",
      unauthorized: "تعذّر تجديد الجلسة. حاول لاحقًا.",
      rateLimited: "محاولات كثيرة جدًا. حاول بعد قليل.",
      unknown: "حدث خطأ ما. حاول لاحقًا.",
    },
  },

  welcome: {
    tagline: "تابعي دورتك واعرفي موعد دورتك التالية مسبقًا.",
    localData:
      "تُحفظ بياناتك على هذا الهاتف فقط. لا تحتاجين إلى حساب، ولا تُرسل بياناتك إلى أي خادم أبدًا.",
    understood: "قرأت هذا وفهمته.",
    start: "ابدئي",
  },

  ring: {
    cycleDay: (n) => `اليوم ${n}`,
  },

  phaseStrip: {
    day: (n) => `اليوم ${n}`,
    range: (from, to) => `الأيام ${from}–${to}`,
  },

  today: {
    endedToday: "انتهت دورتك اليوم",
    onPeriod: "أنتِ في فترة الحيض",
    noData: "لا توجد بيانات بعد",
    noDataHint: "سجّلي دورتك الأولى",
    daysUntil: (n) => `باقٍ ${days(n)} على دورتك`,
    dueToday: "موعد دورتك اليوم",
    late: (n) => `تأخرت دورتك ${days(n)}`,
    endMarkedToday: "حددتِ اليوم كآخر يوم.",
    undo: "تراجع",
    periodEnded: "انتهت دورتي",
    periodStarted: "بدأت دورتي",
    nextPeriod: "الدورة التالية",
    estimateNote: "تقدير: تزداد الدقة كلما سجّلتِ دورات أكثر.",
    mostLikely: (date) => `الأرجح: ${date}`,
    confidenceLine: (level, count, spread) => `الموثوقية: ${level} · بناءً على ${cycles(count)}، ±${days(spread)}`,
    variableNote: "دوراتك تتغير كثيرًا، لذا النطاق واسع والتوقع أقل موثوقية.",
    howCalculated: "كيف يُحسب هذا؟",
    insightsTeaser: (count) =>
      count === 1 ? "تُظهر بياناتك ملاحظة واحدة تستحق النظر." : `تُظهر بياناتك ${count} ملاحظات تستحق النظر.`,
    seeInsights: "عرض الملاحظات",
    phases: "مراحل الدورة",
    todayLog: "سجل اليوم",
    flowLine: (value) => `النزيف: ${value}`,
    moodLine: (value) => `المزاج: ${value}`,
    symptomsLine: (value) => `الأعراض: ${value}`,
    temperatureLine: (value) => `حرارة الجسم الأساسية: ${value} °C`,
    noLog: "لم يُسجَّل شيء اليوم.",
    addLog: "إضافة تسجيل",
  },

  calendar: {
    previousMonth: "الشهر السابق",
    nextMonth: "الشهر التالي",
    legendPeriod: "الدورة (مسجّلة)",
    legendPredicted: "الدورة المتوقعة",
    legendFertile: "نافذة الخصوبة",
    legendOvulation: "الإباضة المتوقعة",
    tapHint: "اضغطي على يوم لإضافة تسجيل.",
  },

  fertility: {
    needPeriod: "سجّلي بداية دورة أولًا لتوقّع نافذة خصوبتك.",
    window: "نافذة الخصوبة",
    opensIn: (value) => (value === 1 ? "تبدأ النافذة غدًا." : `تبدأ النافذة بعد ${days(value)}.`),
    inWindow: "أنتِ الآن في نافذة الخصوبة.",
    passed: "انتهت نافذة هذه الدورة.",
    ovulation: "الإباضة المتوقعة: ",
    estimateNote: "تقدير: لا توجد بيانات كافية بعد.",
    byDay: "الاحتمال حسب اليوم",
    ovulationTag: " · إباضة",
    todayTag: " · اليوم",
  },

  stats: {
    cycle: "الدورة",
    average: "متوسط الدورة",
    median: "الدورة الوسيطة",
    shortest: "الأقصر",
    longest: "الأطول",
    averagePeriod: "متوسط مدة الحيض",
    regularity: "الانتظام",
    notYet: "غير معروف بعد",
    regular: (variation) => `منتظمة (±${days(variation)})`,
    variable: (variation) => `غير منتظمة (±${days(variation)})`,
    counted: "الدورات المحتسبة",
    estimateNote: "* تقدير: تظهر القيم الفعلية بعد تسجيل بدايتين للدورة على الأقل.",
    history: "سجل الدورات",
    noHistory: "لم تُسجَّل أي دورة بعد.",
    cycleLength: (n) => `دورة من ${days(n)}`,
    ongoing: "جارية",
    bleeding: (n) => `${days(n)} من النزيف`,
    noEnd: "لم تُحدَّد النهاية",
    longPressHint: "اضغطي مطولًا على دورة لحذفها.",
    deleteTitle: "حذف الدورة",
    deleteBody: (date) => `حذف الدورة التي بدأت في ${date}؟ لا يمكن التراجع عن ذلك.`,
  },

  day: {
    period: "الدورة",
    futureNote: "لا يمكن أن تبدأ الدورة في تاريخ مستقبلي.",
    endedThisDay: "تم تحديد نهاية النزيف في هذا اليوم.",
    endHere: "تحديده كآخر يوم",
    startHere: "بدأت دورتي في هذا اليوم",
    deleteStart: "حذف بداية الدورة في هذا اليوم",
    deleteTitle: "حذف الدورة",
    deleteBody: "حذف بداية الدورة المسجّلة في هذا اليوم؟",
    flow: "النزيف",
    mood: "المزاج",
    symptoms: "الأعراض",
    temperature: "حرارة الجسم الأساسية (°C)",
    temperaturePlaceholder: "36.6",
    note: "ملاحظة",
  },

  settings: {
    theme: "السمة",
    themeA11y: (name) => `سمة ${name}`,
    language: "اللغة",
    languageAuto: "تلقائي",
    languageAutoHint: "في الوضع التلقائي تُستخدم لغة هاتفك.",
    directionTitle: "أعيدي فتح التطبيق",
    directionBody:
      "سيتغير اتجاه العرض (من اليمين إلى اليسار / من اليسار إلى اليمين) بعد إغلاق التطبيق وفتحه من جديد.",
    insights: "ملاحظات حول الدورة",
    insightsToggle: "عرض الملاحظات",
    insightsHint:
      "إذا خرجت بياناتك عن النطاقات السريرية، ستظهر لك ملاحظة في شاشتي اليوم والإحصاءات. لا تُرسل أي إشعارات.",
    lengths: "المدد الافتراضية",
    lengthsHint: "اتركيها فارغة لحسابها من بياناتك.",
    cycleLength: "طول الدورة (أيام)",
    periodLength: "مدة الحيض (أيام)",
    privacy: "الخصوصية",
    appLock: "قفل التطبيق",
    appLockHint: "يُطلب قفل هاتفك (البصمة أو الوجه أو الرمز) عند فتح التطبيق أو العودة إليه.",
    noDeviceLock: "اضبطي أولًا قفل الشاشة (رمز أو نمط أو بصمة) من إعدادات هاتفك.",
    lockPromptOn: "تشغيل قفل التطبيق",
    lockPromptOff: "إيقاف قفل التطبيق",
    lockFailed: "تعذّر تغيير قفل التطبيق.",
    adPrivacy: "خيارات خصوصية الإعلانات",
    reminders: "التذكيرات",
    beforePeriod: "قبل بداية الدورة",
    off: "إيقاف",
    fertileStart: "عند بداية نافذة الخصوبة",
    remindersHint:
      "قد تظهر التذكيرات على شاشة القفل. إذا كنتِ لا تريدين أن يراها الآخرون، أخفي النص: عندها لا تذكر التذكيرات الدورة أو الخصوبة أبدًا.",
    discreet: "إخفاء نص التذكيرات",
    reminderTime: "وقت التذكير",
    reminderTimeFree: (time) => `ثابت عند ${time} في النسخة المجانية.`,
    pill: "تذكير يومي بحبة منع الحمل",
    pillHint: "يصلك إشعار محايد كل يوم في الوقت الذي تختارينه.",
    pillTime: "وقت الحبة",
    premiumLocked: "هذه الميزة ضمن Premium.",
    premiumTitle: "Premium",
    premiumActive: "Premium مفعّل. شكرًا لك!",
    premiumHint: "بدون إعلانات، مشاركة مع الشريك، سمات إضافية وتذكيرات متقدمة.",
    premiumCta: "احصلي على Premium",
    devPremium: "المطوّر: تجربة Premium",
    permissionDenied: "الإشعارات غير مسموح بها. اسمحي بإشعارات Döngüm من إعدادات هاتفك.",
    data: "بياناتك",
    dataHint:
      "تُحفظ بياناتك على هذا الهاتف فقط ولا تُرسل إلى أي خادم. حذف التطبيق يحذفها؛ وإذا كان النسخ الاحتياطي لهاتفك مفعّلًا، تُستعاد على الهاتف الجديد.",
    exportData: "تصدير البيانات",
    exportHint:
      "احفظي بياناتك في ملف وأرسليه إلى التخزين السحابي أو بريدك الإلكتروني أو هاتفك الجديد. الملف غير مشفّر ويحتوي على معلومات صحية، فاحفظيه في مكان آمن.",
    exportTitle: "نسخة Döngüm الاحتياطية",
    importData: "الاستعادة من ملف",
    importTitle: "استعادة هذه النسخة؟",
    importBody: (cycleCount, logs) =>
      `ستُحذف البيانات الموجودة على هذا الهاتف وتُستبدل بـ${cycleCount} دورة و${logs} تسجيل يومي من الملف. لا يمكن التراجع عن ذلك.`,
    importConfirm: "استعادة",
    importDone: (cycleCount, logs) => `تمت استعادة ${cycleCount} دورة و${logs} تسجيل يومي.`,
    deleteAll: "حذف كل البيانات",
    deleteAllBody: "ستُحذف كل بيانات الدورات والتسجيلات اليومية على هذا الهاتف نهائيًا. لا يمكن التراجع عن ذلك.",
  },

  lock: {
    prompt: "فتح Döngüm",
    locked: "بياناتك مقفلة.",
    unlock: "فتح القفل",
  },

  notifications: {
    channel: "التذكيرات",
    period: "هناك يوم قادم في تقويمك.",
    fertile: "يبدأ شيء جديد في تقويمك اليوم.",
    pill: "حان وقت تذكيرك اليومي.",
    periodSoon: (value) => `باقٍ ${days(value)} على دورتك (تقديريًا).`,
    fertileToday: "تبدأ نافذة خصوبتك اليوم (تقديريًا).",
  },

  premium: {
    title: "Döngüm Premium",
    subtitle: "تابعي دورتك بدون إعلانات وشاركيها مع شريكك.",
    features: [
      { title: "بدون إعلانات", body: "لن تري إعلانات في أي شاشة." },
      {
        title: "المشاركة مع الشريك",
        body: "يتابع شريكك دورتك على هاتفه، وأنتِ تقررين ما تتم مشاركته. إذا كان لدى أحدكما Premium، يُفتح للاثنين. (قريبًا)",
      },
      { title: "سمات إضافية", body: "الشفق وسمات جديدة عند صدورها." },
      { title: "تذكيرات متقدمة", body: "اختاري وقت التذكير واضبطي تذكيرًا يوميًا بحبة منع الحمل." },
    ],
    monthly: "شهري",
    yearly: "سنوي",
    bestValue: "أفضل قيمة",
    priceFromStore: "السعر معروض في المتجر",
    trial: "أول 7 أيام مجانية. ألغي قبل نهاية التجربة ولن يتم خصم أي مبلغ.",
    subscribe: "جرّبي 7 أيام مجانًا",
    comingSoon: "ستتاح المشتريات بعد نشر التطبيق في المتجر.",
    restore: "استعادة المشتريات",
    terms: "يتجدد اشتراكك تلقائيًا في نهاية كل فترة حتى تلغيه. يمكنك الإلغاء في أي وقت من إعدادات الاشتراكات في المتجر.",
    active: "Premium مفعّل. كل الميزات مفتوحة.",
  },
};
