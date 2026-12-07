import type { Messages } from "./tr";

/** Español. Yapı `tr.ts` ile birebir aynı olmak zorunda (bkz. `Messages`). */

const plural = (n: number, one: string, other: string) => `${n} ${n === 1 ? one : other}`;
const SHORT_MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];
const MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const es: Messages = {
  common: {
    appName: "Döngüm",
    cancel: "Cancelar",
    yes: "Sí",
    delete: "Eliminar",
    save: "Guardar",
    saved: "Guardado.",
    retry: "Reintentar",
    edit: "Editar",
    days: (n) => plural(n, "día", "días"),
  },

  dates: {
    months: MONTHS,
    weekdaysShort: ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"],
    long: (day, month, year) => `${day} de ${month} de ${year}`,
    short: (day, month) => `${day} ${SHORT_MONTHS[MONTHS.indexOf(month)] ?? month}`,
    monthYear: (month, year) => `${capitalize(month)} de ${year}`,
    time: (hour) => `${String(hour).padStart(2, "0")}:00`,
    relative: (days) => {
      if (days === 0) return "hoy";
      if (days === 1) return "mañana";
      if (days === -1) return "ayer";
      if (days > 1) return `en ${plural(days, "día", "días")}`;
      return `hace ${plural(Math.abs(days), "día", "días")}`;
    },
  },

  errors: {
    unexpected: "Algo salió mal.",
    loadFailed: "No se pudieron cargar tus datos.",
    saveFailed: "No se pudo guardar.",
    invalidDate: "Fecha no válida.",
    cycleNotFound: "No se encontró el ciclo.",
    noCycleToEnd: "No hay ningún ciclo que terminar.",
    futureStart: "Un periodo no puede empezar en una fecha futura.",
    endBeforeStart: "El periodo no puede terminar antes de empezar.",
    periodTooLong: (max) => `Un periodo no puede durar más de ${max} días.`,
    invalidFlow: "Intensidad del flujo no válida.",
    invalidMood: "Estado de ánimo no válido.",
    temperatureRange: "La temperatura debe estar entre 34 y 43 °C.",
    invalidBackup: "Este archivo no es una copia de seguridad válida de Döngüm o está dañado. Tus registros no se han modificado.",
    periodOverlap: "Estas fechas coinciden con otro periodo que ya registraste.",
    tooSoon: "Un nuevo periodo puede empezar al menos 15 días después del inicio del anterior. Si sigues sangrando, mueve aquí el último día del periodo anterior.",
    lengthRange: (field, min, max) =>
      `${field === "cycleLength" ? "La duración del ciclo" : "La duración del periodo"} debe estar entre ${min} y ${max} días.`,
  },

  labels: {
    flow: {
      spotting: "Manchado",
      light: "Leve",
      medium: "Moderado",
      heavy: "Abundante",
    },
    mood: {
      great: "Genial",
      good: "Bien",
      neutral: "Normal",
      low: "Decaída",
      irritable: "Irritable",
      anxious: "Ansiosa",
    },
    symptom: {
      cramps: "Cólicos",
      headache: "Dolor de cabeza",
      bloating: "Hinchazón",
      backache: "Dolor de espalda",
      tender_breasts: "Sensibilidad en los senos",
      acne: "Acné",
      fatigue: "Cansancio",
      nausea: "Náuseas",
      insomnia: "Insomnio",
      cravings: "Antojos",
    },
    phase: {
      menstrual: "Menstruación",
      follicular: "Fase folicular",
      ovulation: "Ovulación",
      luteal: "Fase lútea",
    },
    phaseAlias: {
      menstrual: "Periodo",
      follicular: null,
      ovulation: null,
      luteal: null,
    },
    fertility: {
      peak: "Máxima",
      high: "Alta",
      medium: "Media",
      low: "Baja",
      none: "Muy baja",
    },
    confidence: {
      high: "Alta",
      medium: "Media",
      low: "Baja",
    },
    theme: {
      rose: "Rosa",
      bloom: "Lavanda",
      ocean: "Océano",
      forest: "Bosque",
      aurora: "Aurora",
    },
  },

  tabs: {
    today: "Hoy",
    calendar: "Calendario",
    fertility: "Fertilidad",
    stats: "Estadísticas",
    settings: "Ajustes",
    day: "Día",
  },

  disclaimer:
    "Döngüm sirve solo para el seguimiento personal y no sustituye el consejo, diagnóstico ni tratamiento " +
    "médico. Las predicciones son estimaciones basadas en tus registros anteriores y no deben usarse como " +
    "método anticonceptivo. Consulta a un médico para las decisiones sobre tu salud.",

  contraception:
    "Es una estimación; el día real de la ovulación cambia de un ciclo a otro. No lo uses como método anticonceptivo.",

  insights: {
    title: "Observaciones del ciclo",
    intro: "Tus registros recientes se compararon con rangos clínicos publicados. Esto no es un diagnóstico.",
    noRecentPeriod: {
      title: "Hace mucho que no registras un periodo",
      body: (days) =>
        `Han pasado ${days} días desde el inicio de tu último periodo. Pasar tres meses sin periodo es una de las situaciones que las guías recomiendan consultar.`,
    },
    irregular: {
      title: "La duración de tu ciclo varía mucho",
      body: (shortest, longest, cycles) =>
        `En tus últimos ${cycles} ciclos, el más corto duró ${shortest} días y el más largo ${longest} (una diferencia de ${longest - shortest} días). En personas adultas esta diferencia suele ser de 7–9 días como máximo.`,
    },
    frequent: {
      title: "Algunos de tus ciclos son cortos",
      body: (count, cycles) =>
        `${count} de tus últimos ${cycles} ciclos duraron menos de 24 días. En personas adultas un ciclo suele durar entre 24 y 38 días.`,
    },
    infrequent: {
      title: "Algunos de tus ciclos son largos",
      body: (count, cycles) =>
        `${count} de tus últimos ${cycles} ciclos duraron más de 38 días. En personas adultas un ciclo suele durar entre 24 y 38 días.`,
    },
    prolongedBleeding: {
      title: "A veces tu sangrado dura mucho",
      body: (count, periods) =>
        `En ${count} de tus últimos ${periods} periodos, el sangrado duró más de 8 días. Normalmente no dura más de 8 días.`,
    },
    sourceFigo: "Fuente: FIGO 2018, parámetros menstruales normales en personas adultas",
    sourceAcog: "Fuente: ACOG Committee Opinion n.º 651",
    advice:
      "Si tus registros son correctos, te sugerimos hablarlo con un médico. Si olvidaste registrar un periodo o pusiste una fecha incorrecta, esta observación puede estar equivocada; revisa primero tus registros.",
    howDecided: "Rangos y fuentes",
  },

  method: {
    title: "¿Cómo se calcula la predicción?",
    methodTitle: "Método",
    steps: [
      "Próximo periodo: se suma la mediana de tus últimos 6 ciclos al inicio de tu último periodo. La mediana se ve menos afectada que la media por un ciclo inusual.",
      "Rango: una desviación estándar de tus ciclos recientes (mínimo 1 y máximo 10 días). Aproximadamente dos tercios de los ciclos caen dentro de este rango.",
      "Ovulación: se cuentan 14 días hacia atrás desde el próximo periodo. La fase anterior al periodo (fase lútea) es bastante constante entre personas.",
      "Ventana fértil: desde 5 días antes hasta 1 día después de la ovulación. Los espermatozoides pueden sobrevivir hasta 5 días.",
      "Los intervalos de menos de 15 o más de 60 días se consideran errores de registro y no se tienen en cuenta.",
    ],
    yourDataTitle: "Tus datos",
    cyclesUsed: "Ciclos usados",
    median: "Ciclo mediano",
    range: "Más corto – más largo",
    variation: "Desviación estándar",
    confidence: "Confianza",
    noData: "Aún no se ha medido ninguna duración de ciclo; se supone un ciclo medio de 28 días.",
    accuracyTitle: "Precisión de predicciones anteriores",
    accuracyBody: (count, error) => `Tus últimas ${count} predicciones se desviaron ${error} días de media.`,
    biasLate: (days) => `Tu periodo suele llegar ${days} días después de la predicción.`,
    biasEarly: (days) => `Tu periodo suele llegar ${days} días antes de la predicción.`,
    accuracyNone:
      "Aún no hay suficientes predicciones para medirla. Cuando registras el inicio de un periodo, se guarda la predicción mostrada ese día y se compara con la fecha real.",
    limitsTitle: "Limitaciones",
    limitsBody:
      "Es un método de calendario: solo tiene en cuenta la duración de tus ciclos anteriores. No puede considerar el estrés, enfermedades, medicamentos, anticonceptivos ni la lactancia. El día de ovulación es una estimación, no una medición, y no debe usarse como método anticonceptivo.",
    thresholdsTitle: "Rangos usados en las observaciones",
    thresholdsBody:
      "En personas adultas, un ciclo normal dura 24–38 días, la diferencia entre el ciclo más corto y el más largo es de 7–9 días según la edad y el sangrado dura como máximo 8 días (FIGO 2018). En adolescentes los ciclos pueden variar entre 21 y 45 días (ACOG). Como no conocemos tu edad, las observaciones usan el extremo más amplio de estos rangos, esperan al menos 3 ciclos y nunca avisan por un único ciclo inusual.",
    sourcesTitle: "Fuentes",
  },

  partner: {
    title: "Pareja",
    unavailable: "Compartir con tu pareja estará disponible pronto.",
    intro:
      "Comparte tu ciclo con tu pareja: verá el día de tu ciclo, el rango de tu próximo periodo y tu ventana fértil en Döngüm, en su propio teléfono.",
    privacyTitle: "Privacidad",
    privacyBody:
      "El resumen compartido se cifra en tu teléfono; la clave solo está en el código de invitación. Nuestro servidor no puede leer tus datos. Tus notas, temperatura y flujo nunca se comparten. Puedes desconectarte cuando quieras.",
    ownerTitle: "Comparte tu ciclo",
    invite: "Invita a tu pareja",
    waiting: "Esperando a que tu pareja acepte la invitación.",
    connected: "Tu pareja está conectada. Tu resumen se actualiza automáticamente.",
    statusUnknown: "Ahora mismo no se puede comprobar la conexión.",
    sendInvite: "Enviar código de invitación",
    inviteMessage: (code) =>
      `Quiero compartir mi ciclo contigo en Döngüm. En la app, ve a Ajustes → Pareja → "Tengo un código de invitación" y pega este código:\n\n${code}`,
    inviteHint:
      "Envía el código solo a tu pareja: cualquiera que lo tenga podría ver tu resumen. Si creas una invitación nueva, el código anterior deja de ser válido.",
    newInvite: "Crear un código nuevo",
    shareMood: "Compartir también mi estado de ánimo y síntomas de hoy",
    stop: "Dejar de compartir",
    stopTitle: "¿Dejar de compartir?",
    stopBody: "Tu pareja ya no verá tu ciclo y el resumen cifrado del servidor se eliminará.",
    followTitle: "El ciclo de tu pareja",
    joinPrompt: "Si tu pareja te ha enviado un código de invitación, pégalo aquí.",
    codeLabel: "Código de invitación",
    join: "Conectar",
    leave: "Desconectar",
    leaveTitle: "¿Desconectar?",
    leaveBody: "Ya no verás el ciclo de tu pareja. Para volver a conectarte necesitarás un código nuevo.",
    noSnapshot: "Tu pareja aún no ha compartido ningún resumen.",
    unreadable: "Este resumen viene de una versión más reciente; actualiza la app para verlo.",
    updated: (date) => `Última actualización: ${date}`,
    cycleDay: (n) => `Día ${n} del ciclo`,
    onPeriod: "Ahora tiene el periodo",
    nextPeriod: "Próximo periodo",
    fertile: "Ventana fértil",
    ovulation: "Ovulación prevista: ",
    mood: "Estado de ánimo de hoy: ",
    symptoms: "Síntomas de hoy: ",
    serverTitle: "Mis datos en el servidor",
    serverBody:
      "Para compartir con tu pareja, el servidor solo guarda un identificador anónimo del dispositivo y el resumen cifrado; ni nombre, ni correo, ni datos de salud legibles.",
    deleteServer: "Eliminar mis datos del servidor",
    deleteServerTitle: "¿Eliminar tus datos del servidor?",
    deleteServerBody:
      "Se terminan las conexiones y lo compartido, y los datos cifrados del servidor se eliminan para siempre. Los registros de tu teléfono no se ven afectados.",
    todayTitle: "Tu pareja",
    settingsHint: "Comparte tu ciclo con tu pareja con cifrado de extremo a extremo, o sigue el ciclo de tu pareja.",
    open: "Ajustes de pareja",
    errors: {
      notConfigured: "Compartir con tu pareja estará disponible pronto.",
      network: "No se pudo conectar con el servidor. Comprueba tu conexión a internet.",
      invalidInvite: "Este código de invitación no es válido o ya no se puede usar.",
      alreadyJoined: "Otro teléfono ya usó esta invitación. Pide a tu pareja un código nuevo.",
      ownInvite: "No puedes conectarte a tu propia invitación.",
      gone: "Esto ya no se está compartiendo.",
      unauthorized: "No se pudo renovar la sesión. Inténtalo más tarde.",
      rateLimited: "Demasiados intentos. Inténtalo dentro de un rato.",
      unknown: "Algo salió mal. Inténtalo más tarde.",
    },
  },

  welcome: {
    tagline: "Sigue tu ciclo y anticípate a tu próximo periodo.",
    localData:
      "Tus registros se guardan solo en este teléfono. No necesitas cuenta y tus datos nunca se envían a un servidor.",
    understood: "Lo he leído y lo entiendo.",
    start: "Empezar",
  },

  ring: {
    cycleDay: (n) => `Día ${n}`,
  },

  phaseStrip: {
    day: (n) => `Día ${n}`,
    range: (from, to) => `Días ${from}–${to}`,
  },

  today: {
    endedToday: "Tu periodo terminó hoy",
    onPeriod: "Tienes el periodo",
    noData: "Aún no hay registros",
    noDataHint: "Registra tu primer periodo",
    daysUntil: (n) => (n === 1 ? "Falta 1 día para tu periodo" : `Faltan ${n} días para tu periodo`),
    dueToday: "Tu periodo debería llegar hoy",
    late: (n) => `Tu periodo se retrasa ${plural(n, "día", "días")}`,
    endMarkedToday: "Marcaste hoy como último día.",
    undo: "Deshacer",
    stillBleedingHint: "¿Sigues sangrando? Puedes mover el último día a hoy.",
    periodEnded: "Terminó mi periodo",
    periodStarted: "Empezó mi periodo",
    nextPeriod: "Próximo periodo",
    estimateNote: "Estimación: la precisión mejora a medida que registras más ciclos.",
    mostLikely: (date) => `Lo más probable: ${date}`,
    confidenceLine: (level, cycles, spread) =>
      `Confianza: ${level} · basada en ${plural(cycles, "ciclo", "ciclos")}, ±${plural(spread, "día", "días")}`,
    variableNote: "Tus ciclos varían mucho, así que el rango es amplio y la predicción menos fiable.",
    howCalculated: "¿Cómo se calcula?",
    insightsTeaser: (count) =>
      count === 1
        ? "Tus registros muestran 1 observación que vale la pena revisar."
        : `Tus registros muestran ${count} observaciones que vale la pena revisar.`,
    seeInsights: "Ver observaciones",
    phases: "Fases del ciclo",
    todayLog: "Registro de hoy",
    flowLine: (value) => `Flujo: ${value}`,
    moodLine: (value) => `Ánimo: ${value}`,
    symptomsLine: (value) => `Síntomas: ${value}`,
    temperatureLine: (value) => `Temperatura basal: ${value} °C`,
    noLog: "Hoy no hay nada registrado.",
    addLog: "Añadir registro",
    addPastHint: "Si añades tus periodos anteriores, las predicciones serán más precisas desde ya.",
  },

  calendar: {
    previousMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    legendPeriod: "Periodo (registrado)",
    legendPredicted: "Periodo previsto",
    legendFertile: "Ventana fértil",
    legendOvulation: "Ovulación prevista",
    tapHint: "Toca un día para añadir un registro.",
  },

  fertility: {
    needPeriod: "Registra primero el inicio de un periodo para predecir tu ventana fértil.",
    window: "Ventana fértil",
    opensIn: (days) =>
      days === 1 ? "La ventana se abre mañana." : `La ventana se abre en ${plural(days, "día", "días")}.`,
    inWindow: "Ahora estás en tu ventana fértil.",
    passed: "La ventana de este ciclo ya ha pasado.",
    ovulation: "Ovulación prevista: ",
    estimateNote: "Estimación: aún no hay suficientes registros.",
    byDay: "Probabilidad por día",
    ovulationTag: " · ovulación",
    todayTag: " · hoy",
  },

  stats: {
    cycle: "Ciclo",
    average: "Ciclo medio",
    median: "Ciclo mediano",
    shortest: "Más corto",
    longest: "Más largo",
    averagePeriod: "Duración media del periodo",
    regularity: "Regularidad",
    notYet: "Aún no se sabe",
    regular: (variation) => `Regular (±${plural(variation, "día", "días")})`,
    variable: (variation) => `Irregular (±${plural(variation, "día", "días")})`,
    counted: "Ciclos contados",
    estimateNote: "* Estimación: los valores reales aparecen cuando hayas registrado al menos dos inicios de periodo.",
    history: "Historial de ciclos",
    noHistory: "Aún no hay ciclos registrados.",
    cycleLength: (n) => `Ciclo de ${n} días`,
    ongoing: "En curso",
    bleeding: (n) => `${plural(n, "día", "días")} de sangrado`,
    noEnd: "fin no marcado",
    longPressHint: "Mantén pulsado un ciclo para eliminarlo.",
    deleteTitle: "Eliminar ciclo",
    deleteBody: (date) => `¿Eliminar el ciclo que empezó el ${date}? Esta acción no se puede deshacer.`,
  },

  day: {
    period: "Periodo",
    futureNote: "Un periodo no puede empezar en una fecha futura.",
    endedThisDay: "El sangrado está marcado como terminado este día.",
    endHere: "Marcar como último día",
    startHere: "Mi periodo empezó este día",
    deleteStart: "Eliminar el inicio de periodo de este día",
    deletePeriod: "Eliminar este periodo",
    deleteTitle: "Eliminar ciclo",
    deleteBody: "¿Eliminar el inicio de periodo registrado este día?",
    flow: "Flujo",
    mood: "Ánimo",
    symptoms: "Síntomas",
    temperature: "Temperatura basal (°C)",
    temperaturePlaceholder: "36,6",
    note: "Nota",
  },

  settings: {
    theme: "Tema",
    themeA11y: (name) => `Tema ${name}`,
    language: "Idioma",
    languageAuto: "Automático",
    languageAutoHint: "En automático se usa el idioma de tu teléfono.",
    directionTitle: "Vuelve a abrir la app",
    directionBody:
      "La dirección del diseño (de derecha a izquierda / de izquierda a derecha) cambiará cuando cierres y vuelvas a abrir la app.",
    insights: "Observaciones del ciclo",
    insightsToggle: "Mostrar observaciones",
    insightsHint:
      "Si tus registros quedan fuera de los rangos clínicos, verás una nota en las pantallas Hoy y Estadísticas. No se envían notificaciones.",
    lengths: "Duraciones predeterminadas",
    lengthsHint: "Déjalo vacío para calcularlas a partir de tus registros.",
    cycleLength: "Duración del ciclo (días)",
    periodLength: "Duración del periodo (días)",
    privacy: "Privacidad",
    appLock: "Bloqueo de la app",
    appLockHint: "Se pide el bloqueo de tu teléfono (huella, rostro o PIN) al abrir la app o volver a ella.",
    noDeviceLock: "Primero configura un bloqueo de pantalla (PIN, patrón o huella) en los ajustes de tu teléfono.",
    lockPromptOn: "Activar el bloqueo de la app",
    lockPromptOff: "Desactivar el bloqueo de la app",
    lockFailed: "No se pudo cambiar el bloqueo de la app.",
    adPrivacy: "Opciones de privacidad de anuncios",
    reminders: "Recordatorios",
    beforePeriod: "Antes de que empiece tu periodo",
    off: "No",
    fertileStart: "Cuando empiece la ventana fértil",
    remindersHint:
      "Los recordatorios pueden aparecer en la pantalla de bloqueo. Si no quieres que otros los vean, oculta el texto: así nunca mencionan el periodo ni la fertilidad.",
    discreet: "Ocultar el texto de los recordatorios",
    reminderTime: "Hora del recordatorio",
    reminderTimeFree: (time) => `Fija a las ${time} en la versión gratuita.`,
    pill: "Recordatorio diario de la píldora",
    pillHint: "Cada día, a la hora que elijas, llega una notificación neutra.",
    pillTime: "Hora de la píldora",
    premiumLocked: "Esta función forma parte de Premium.",
    premiumTitle: "Premium",
    premiumActive: "Premium está activo. ¡Gracias!",
    premiumHint: "Sin anuncios, compartir con tu pareja, temas extra y recordatorios avanzados.",
    premiumCta: "Obtener Premium",
    devPremium: "Desarrollador: probar Premium",
    permissionDenied: "Las notificaciones no están permitidas. Permítelas para Döngüm en los ajustes de tu teléfono.",
    data: "Tus datos",
    dataHint:
      "Tus registros se guardan solo en este teléfono y nunca se envían a un servidor. Si desinstalas la app se eliminan; si la copia de seguridad de tu teléfono está activada, se restauran en un teléfono nuevo.",
    exportData: "Exportar registros",
    exportHint:
      "Guarda tus registros en un archivo y envíalo a tu almacenamiento en la nube, a tu correo o a tu nuevo teléfono. El archivo no está cifrado y contiene datos de salud; guárdalo en un lugar de confianza.",
    exportTitle: "Copia de seguridad de Döngüm",
    importData: "Restaurar desde archivo",
    importTitle: "¿Restaurar esta copia?",
    importBody: (cycles, logs) =>
      `Los registros de este teléfono se eliminarán y se sustituirán por ${cycles} ciclos y ${logs} registros diarios del archivo. Esta acción no se puede deshacer.`,
    importConfirm: "Restaurar",
    importDone: (cycles, logs) => `Se restauraron ${cycles} ciclos y ${logs} registros diarios.`,
    deleteAll: "Eliminar todos los registros",
    deleteAllBody: "Todos los registros de ciclos y diarios de este teléfono se eliminarán para siempre. Esta acción no se puede deshacer.",
  },

  pastPeriod: {
    title: "Añadir un periodo anterior",
    intro:
      "Añade los periodos que recuerdes. Toca el día en que empezó y luego el día en que terminó. Si duró un solo día, toca el mismo día dos veces.",
    pickStart: "Toca el día en que empezó.",
    pickEnd: "Ahora toca el día en que terminó.",
    save: "Guardar",
    saved: "Añadido. Puedes añadir otro si quieres.",
    existing: "Periodo registrado",
    selected: "Seleccionado",
  },

  lock: {
    prompt: "Desbloquear Döngüm",
    locked: "Tus registros están bloqueados.",
    unlock: "Desbloquear",
  },

  notifications: {
    channel: "Recordatorios",
    period: "Se acerca un día en tu calendario.",
    fertile: "Hoy empieza algo nuevo en tu calendario.",
    pill: "Es la hora de tu recordatorio diario.",
    periodSoon: (days) =>
      days === 1 ? "Falta 1 día para tu periodo (estimación)." : `Faltan ${days} días para tu periodo (estimación).`,
    fertileToday: "Tu ventana fértil empieza hoy (estimación).",
  },

  premium: {
    title: "Döngüm Premium",
    subtitle: "Sigue tu ciclo sin anuncios y compártelo con tu pareja.",
    features: [
      { title: "Sin anuncios", body: "No verás anuncios en ninguna pantalla." },
      {
        title: "Compartir con tu pareja",
        body: "Tu pareja sigue tu ciclo en su propio teléfono; tú decides qué se comparte. Si uno de los dos tiene Premium, se desbloquea para ambos. (Próximamente)",
      },
      { title: "Temas extra", body: "Aurora y nuevos temas a medida que lleguen." },
      { title: "Recordatorios avanzados", body: "Elige la hora del recordatorio y configura un recordatorio diario de la píldora." },
    ],
    monthly: "Mensual",
    yearly: "Anual",
    bestValue: "Mejor precio",
    priceFromStore: "Precio indicado en la tienda",
    trial: "Los primeros 7 días son gratis. Cancela antes de que termine la prueba y no se te cobrará.",
    subscribe: "Prueba 7 días gratis",
    comingSoon: "Las compras se abrirán cuando la app esté publicada en la tienda.",
    restore: "Restaurar compras",
    terms:
      "Tu suscripción se renueva automáticamente al final de cada periodo hasta que la canceles. Puedes cancelarla cuando quieras en la configuración de suscripciones de tu tienda.",
    active: "Premium está activo. Todas las funciones están desbloqueadas.",
  },
};
