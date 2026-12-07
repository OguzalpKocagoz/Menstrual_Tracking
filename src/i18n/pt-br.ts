import type { Messages } from "./tr";

/** Português (Brasil). Yapı `tr.ts` ile birebir aynı olmak zorunda (bkz. `Messages`). */

const plural = (n: number, one: string, other: string) => `${n} ${n === 1 ? one : other}`;
const MONTHS = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const ptBR: Messages = {
  common: {
    appName: "Döngüm",
    cancel: "Cancelar",
    yes: "Sim",
    delete: "Excluir",
    save: "Salvar",
    saved: "Salvo.",
    retry: "Tentar de novo",
    edit: "Editar",
    days: (n) => plural(n, "dia", "dias"),
  },

  dates: {
    months: MONTHS,
    weekdaysShort: ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"],
    long: (day, month, year) => `${day} de ${month} de ${year}`,
    short: (day, month) => `${day} ${month.slice(0, 3)}`,
    monthYear: (month, year) => `${capitalize(month)} de ${year}`,
    time: (hour) => `${String(hour).padStart(2, "0")}:00`,
    relative: (days) => {
      if (days === 0) return "hoje";
      if (days === 1) return "amanhã";
      if (days === -1) return "ontem";
      if (days > 1) return `em ${plural(days, "dia", "dias")}`;
      return `há ${plural(Math.abs(days), "dia", "dias")}`;
    },
  },

  errors: {
    unexpected: "Algo deu errado.",
    loadFailed: "Não foi possível carregar seus dados.",
    saveFailed: "Não foi possível salvar.",
    invalidDate: "Data inválida.",
    cycleNotFound: "Ciclo não encontrado.",
    noCycleToEnd: "Não há nenhum ciclo para encerrar.",
    futureStart: "A menstruação não pode começar em uma data futura.",
    endBeforeStart: "A menstruação não pode terminar antes de começar.",
    periodTooLong: (max) => `A menstruação não pode durar mais de ${max} dias.`,
    invalidFlow: "Intensidade do fluxo inválida.",
    invalidMood: "Humor inválido.",
    temperatureRange: "A temperatura deve estar entre 34 e 43 °C.",
    invalidBackup: "Este arquivo não é um backup válido do Döngüm ou está danificado. Seus registros não foram alterados.",
    periodOverlap: "Essas datas coincidem com outra menstruação já registrada.",
    tooSoon: "Uma nova menstruação só pode começar pelo menos 15 dias depois do início da anterior. Se o sangramento continua, mova para cá o último dia da menstruação anterior.",
    lengthRange: (field, min, max) =>
      `${field === "cycleLength" ? "A duração do ciclo" : "A duração da menstruação"} deve estar entre ${min} e ${max} dias.`,
  },

  labels: {
    flow: {
      spotting: "Escape",
      light: "Leve",
      medium: "Médio",
      heavy: "Intenso",
    },
    mood: {
      great: "Ótima",
      good: "Bem",
      neutral: "Normal",
      low: "Pra baixo",
      irritable: "Irritada",
      anxious: "Ansiosa",
    },
    symptom: {
      cramps: "Cólica",
      headache: "Dor de cabeça",
      bloating: "Inchaço",
      backache: "Dor nas costas",
      tender_breasts: "Seios sensíveis",
      acne: "Acne",
      fatigue: "Cansaço",
      nausea: "Náusea",
      insomnia: "Insônia",
      cravings: "Desejos",
    },
    phase: {
      menstrual: "Menstruação",
      follicular: "Fase folicular",
      ovulation: "Ovulação",
      luteal: "Fase lútea",
    },
    phaseAlias: {
      menstrual: "Menstruação",
      follicular: null,
      ovulation: null,
      luteal: null,
    },
    fertility: {
      peak: "Pico",
      high: "Alta",
      medium: "Média",
      low: "Baixa",
      none: "Muito baixa",
    },
    confidence: {
      high: "Alta",
      medium: "Média",
      low: "Baixa",
    },
    theme: {
      rose: "Rosa",
      bloom: "Lavanda",
      ocean: "Oceano",
      forest: "Floresta",
      aurora: "Aurora",
    },
  },

  tabs: {
    today: "Hoje",
    calendar: "Calendário",
    fertility: "Fertilidade",
    stats: "Estatísticas",
    settings: "Ajustes",
    day: "Dia",
  },

  disclaimer:
    "O Döngüm serve apenas para acompanhamento pessoal e não substitui orientação, diagnóstico ou " +
    "tratamento médico. As previsões são estimativas baseadas nos seus registros anteriores e não devem ser " +
    "usadas como método contraceptivo. Converse com um médico sobre decisões relacionadas à sua saúde.",

  contraception:
    "Isto é uma estimativa; o dia real da ovulação muda de um ciclo para outro. Não use como método contraceptivo.",

  insights: {
    title: "Observações do ciclo",
    intro: "Seus registros recentes foram comparados com faixas clínicas publicadas. Isto não é um diagnóstico.",
    noRecentPeriod: {
      title: "Nenhuma menstruação registrada há muito tempo",
      body: (days) =>
        `Já se passaram ${days} dias desde o início da sua última menstruação. Ficar três meses sem menstruar é uma das situações que as diretrizes recomendam investigar.`,
    },
    irregular: {
      title: "A duração do seu ciclo varia muito",
      body: (shortest, longest, cycles) =>
        `Nos seus últimos ${cycles} ciclos, o mais curto teve ${shortest} dias e o mais longo ${longest} (uma diferença de ${longest - shortest} dias). Em adultas essa diferença costuma ficar em até 7–9 dias.`,
    },
    frequent: {
      title: "Alguns dos seus ciclos são curtos",
      body: (count, cycles) =>
        `${count} dos seus últimos ${cycles} ciclos tiveram menos de 24 dias. Em adultas um ciclo costuma durar de 24 a 38 dias.`,
    },
    infrequent: {
      title: "Alguns dos seus ciclos são longos",
      body: (count, cycles) =>
        `${count} dos seus últimos ${cycles} ciclos tiveram mais de 38 dias. Em adultas um ciclo costuma durar de 24 a 38 dias.`,
    },
    prolongedBleeding: {
      title: "Às vezes seu sangramento dura muito",
      body: (count, periods) =>
        `Em ${count} das suas últimas ${periods} menstruações, o sangramento durou mais de 8 dias. Normalmente ele não passa de 8 dias.`,
    },
    sourceFigo: "Fonte: FIGO 2018, parâmetros menstruais normais em adultas",
    sourceAcog: "Fonte: ACOG Committee Opinion nº 651",
    advice:
      "Se seus registros estiverem corretos, sugerimos conversar com um médico. Se você esqueceu de registrar uma menstruação ou colocou uma data errada, esta observação pode estar errada; confira seus registros primeiro.",
    howDecided: "Faixas e fontes",
  },

  method: {
    title: "Como a previsão é calculada?",
    methodTitle: "Método",
    steps: [
      "Próxima menstruação: a mediana dos seus últimos 6 ciclos é somada ao início da sua última menstruação. A mediana é menos afetada do que a média por um único ciclo fora do comum.",
      "Intervalo: um desvio padrão dos seus ciclos recentes (no mínimo 1 e no máximo 10 dias). Cerca de dois terços dos ciclos caem dentro desse intervalo.",
      "Ovulação: contam-se 14 dias para trás a partir da próxima menstruação. A fase antes da menstruação (fase lútea) é bastante constante entre pessoas.",
      "Janela fértil: de 5 dias antes até 1 dia depois da ovulação. Os espermatozoides podem sobreviver por até 5 dias.",
      "Intervalos menores que 15 ou maiores que 60 dias são considerados erros de registro e ficam de fora.",
    ],
    yourDataTitle: "Seus dados",
    cyclesUsed: "Ciclos usados",
    median: "Ciclo mediano",
    range: "Mais curto – mais longo",
    variation: "Desvio padrão",
    confidence: "Confiança",
    noData: "Nenhuma duração de ciclo medida ainda; considera-se um ciclo médio de 28 dias.",
    accuracyTitle: "Precisão das previsões anteriores",
    accuracyBody: (count, error) => `Suas últimas ${count} previsões erraram em média ${error} dias.`,
    biasLate: (days) => `Sua menstruação costuma vir ${days} dias depois da previsão.`,
    biasEarly: (days) => `Sua menstruação costuma vir ${days} dias antes da previsão.`,
    accuracyNone:
      "Ainda não há previsões suficientes para medir. Quando você registra o início de uma menstruação, a previsão mostrada naquele dia é salva e comparada com a data real.",
    limitsTitle: "Limitações",
    limitsBody:
      "Este é um método de calendário: ele considera apenas a duração dos seus ciclos anteriores. Não leva em conta estresse, doenças, medicamentos, anticoncepcionais ou amamentação. O dia da ovulação é uma estimativa, não uma medição, e não deve ser usado como método contraceptivo.",
    thresholdsTitle: "Faixas usadas nas observações",
    thresholdsBody:
      "Em adultas, um ciclo normal dura de 24 a 38 dias, a diferença entre o ciclo mais curto e o mais longo é de 7–9 dias conforme a idade e o sangramento dura no máximo 8 dias (FIGO 2018). Em adolescentes os ciclos podem variar de 21 a 45 dias (ACOG). Como não sabemos sua idade, as observações usam o limite mais amplo dessas faixas, esperam pelo menos 3 ciclos e nunca alertam por um único ciclo fora do comum.",
    sourcesTitle: "Fontes",
  },

  partner: {
    title: "Parceiro",
    unavailable: "O compartilhamento com o parceiro chega em breve.",
    intro:
      "Compartilhe seu ciclo com seu parceiro: ele vê o dia do seu ciclo, o intervalo da próxima menstruação e sua janela fértil no Döngüm, no próprio celular.",
    privacyTitle: "Privacidade",
    privacyBody:
      "O resumo compartilhado é criptografado no seu celular; a chave existe apenas no código de convite. Nosso servidor não consegue ler seus dados. Suas anotações, temperatura e fluxo nunca são compartilhados. Você pode desconectar quando quiser.",
    ownerTitle: "Compartilhe seu ciclo",
    invite: "Convidar parceiro",
    waiting: "Aguardando seu parceiro aceitar o convite.",
    connected: "Seu parceiro está conectado. Seu resumo é atualizado automaticamente.",
    statusUnknown: "Não foi possível verificar a conexão agora.",
    sendInvite: "Enviar código de convite",
    inviteMessage: (code) =>
      `Quero compartilhar meu ciclo com você no Döngüm. No app, vá em Ajustes → Parceiro → "Tenho um código de convite" e cole este código:\n\n${code}`,
    inviteHint:
      "Envie o código só para o seu parceiro: quem tiver o código pode ver seu resumo. Criar um novo convite invalida o código anterior.",
    newInvite: "Criar um novo código",
    shareMood: "Compartilhar também meu humor e sintomas de hoje",
    stop: "Parar de compartilhar",
    stopTitle: "Parar de compartilhar?",
    stopBody: "Seu parceiro não verá mais seu ciclo e o resumo criptografado no servidor será excluído.",
    followTitle: "Ciclo do seu parceiro",
    joinPrompt: "Se seu parceiro te enviou um código de convite, cole aqui.",
    codeLabel: "Código de convite",
    join: "Conectar",
    leave: "Desconectar",
    leaveTitle: "Desconectar?",
    leaveBody: "Você não verá mais o ciclo do seu parceiro. Para reconectar será preciso um novo código.",
    noSnapshot: "Seu parceiro ainda não compartilhou um resumo.",
    unreadable: "Este resumo vem de uma versão mais nova; atualize o app para vê-lo.",
    updated: (date) => `Última atualização: ${date}`,
    cycleDay: (n) => `Dia ${n} do ciclo`,
    onPeriod: "Menstruada agora",
    nextPeriod: "Próxima menstruação",
    fertile: "Janela fértil",
    ovulation: "Ovulação prevista: ",
    mood: "Humor de hoje: ",
    symptoms: "Sintomas de hoje: ",
    serverTitle: "Meus dados no servidor",
    serverBody:
      "Para o compartilhamento, o servidor guarda apenas um identificador anônimo do aparelho e o resumo criptografado; nenhum nome, e-mail ou dado de saúde legível.",
    deleteServer: "Excluir meus dados do servidor",
    deleteServerTitle: "Excluir seus dados do servidor?",
    deleteServerBody:
      "Compartilhamentos e conexões são encerrados e os dados criptografados no servidor são excluídos permanentemente. Os registros no seu celular não são afetados.",
    todayTitle: "Seu parceiro",
    settingsHint: "Compartilhe seu ciclo com seu parceiro com criptografia de ponta a ponta, ou acompanhe o ciclo do seu parceiro.",
    open: "Ajustes do parceiro",
    errors: {
      notConfigured: "O compartilhamento com o parceiro chega em breve.",
      network: "Não foi possível acessar o servidor. Verifique sua conexão com a internet.",
      invalidInvite: "Este código de convite é inválido ou não pode mais ser usado.",
      alreadyJoined: "Outro celular já usou este convite. Peça um novo código ao seu parceiro.",
      ownInvite: "Você não pode se conectar ao seu próprio convite.",
      gone: "Este compartilhamento não existe mais.",
      unauthorized: "Não foi possível renovar sua sessão. Tente mais tarde.",
      rateLimited: "Muitas tentativas. Tente de novo daqui a pouco.",
      unknown: "Algo deu errado. Tente mais tarde.",
    },
  },

  welcome: {
    tagline: "Acompanhe seu ciclo e saiba quando vem a próxima menstruação.",
    localData:
      "Seus registros ficam salvos apenas neste celular. Você não precisa de conta e seus dados nunca são enviados a um servidor.",
    understood: "Li e entendi.",
    start: "Começar",
  },

  ring: {
    cycleDay: (n) => `Dia ${n}`,
  },

  phaseStrip: {
    day: (n) => `Dia ${n}`,
    range: (from, to) => `Dias ${from}–${to}`,
  },

  today: {
    endedToday: "Sua menstruação terminou hoje",
    onPeriod: "Você está menstruada",
    noData: "Nenhum registro ainda",
    noDataHint: "Registre sua primeira menstruação",
    daysUntil: (n) => (n === 1 ? "Falta 1 dia para a menstruação" : `Faltam ${n} dias para a menstruação`),
    dueToday: "Sua menstruação deve vir hoje",
    late: (n) => `Sua menstruação está ${plural(n, "dia", "dias")} atrasada`,
    endMarkedToday: "Você marcou hoje como o último dia.",
    undo: "Desfazer",
    stillBleedingHint: "Ainda sangrando? Você pode mover o último dia para hoje.",
    periodEnded: "Minha menstruação acabou",
    periodStarted: "Minha menstruação começou",
    nextPeriod: "Próxima menstruação",
    estimateNote: "Estimativa: a precisão melhora conforme você registra mais ciclos.",
    mostLikely: (date) => `Mais provável: ${date}`,
    confidenceLine: (level, cycles, spread) =>
      `Confiança: ${level} · com base em ${plural(cycles, "ciclo", "ciclos")}, ±${plural(spread, "dia", "dias")}`,
    variableNote: "Seus ciclos variam muito, então o intervalo é amplo e a previsão é menos confiável.",
    howCalculated: "Como isso é calculado?",
    insightsTeaser: (count) =>
      count === 1
        ? "Seus registros mostram 1 observação que vale a pena ver."
        : `Seus registros mostram ${count} observações que valem a pena ver.`,
    seeInsights: "Ver observações",
    phases: "Fases do ciclo",
    todayLog: "Registro de hoje",
    flowLine: (value) => `Fluxo: ${value}`,
    moodLine: (value) => `Humor: ${value}`,
    symptomsLine: (value) => `Sintomas: ${value}`,
    temperatureLine: (value) => `Temperatura basal: ${value} °C`,
    noLog: "Nada registrado hoje.",
    addLog: "Adicionar registro",
    addPastHint: "Adicionar suas menstruações anteriores deixa as previsões mais precisas na hora.",
  },

  calendar: {
    previousMonth: "Mês anterior",
    nextMonth: "Próximo mês",
    legendPeriod: "Menstruação (registrada)",
    legendPredicted: "Menstruação prevista",
    legendFertile: "Janela fértil",
    legendOvulation: "Ovulação prevista",
    tapHint: "Toque em um dia para adicionar um registro.",
  },

  fertility: {
    needPeriod: "Registre primeiro o início de uma menstruação para prever sua janela fértil.",
    window: "Janela fértil",
    opensIn: (days) =>
      days === 1 ? "A janela abre amanhã." : `A janela abre em ${plural(days, "dia", "dias")}.`,
    inWindow: "Você está na sua janela fértil agora.",
    passed: "A janela deste ciclo já passou.",
    ovulation: "Ovulação prevista: ",
    estimateNote: "Estimativa: ainda não há registros suficientes.",
    byDay: "Chance por dia",
    ovulationTag: " · ovulação",
    todayTag: " · hoje",
  },

  stats: {
    cycle: "Ciclo",
    average: "Ciclo médio",
    median: "Ciclo mediano",
    shortest: "Mais curto",
    longest: "Mais longo",
    averagePeriod: "Duração média da menstruação",
    regularity: "Regularidade",
    notYet: "Ainda não se sabe",
    regular: (variation) => `Regular (±${plural(variation, "dia", "dias")})`,
    variable: (variation) => `Irregular (±${plural(variation, "dia", "dias")})`,
    counted: "Ciclos contados",
    estimateNote: "* Estimativa: os valores reais aparecem depois que você registrar pelo menos dois inícios de menstruação.",
    history: "Histórico de ciclos",
    noHistory: "Nenhum ciclo registrado ainda.",
    cycleLength: (n) => `Ciclo de ${n} dias`,
    ongoing: "Em andamento",
    bleeding: (n) => `${plural(n, "dia", "dias")} de sangramento`,
    noEnd: "fim não marcado",
    longPressHint: "Toque e segure um ciclo para excluí-lo.",
    deleteTitle: "Excluir ciclo",
    deleteBody: (date) => `Excluir o ciclo que começou em ${date}? Isso não pode ser desfeito.`,
  },

  day: {
    period: "Menstruação",
    futureNote: "A menstruação não pode começar em uma data futura.",
    endedThisDay: "O sangramento está marcado como encerrado neste dia.",
    endHere: "Marcar como último dia",
    startHere: "Minha menstruação começou neste dia",
    deleteStart: "Excluir o início de menstruação deste dia",
    deletePeriod: "Excluir esta menstruação",
    deleteTitle: "Excluir ciclo",
    deleteBody: "Excluir o início de menstruação registrado neste dia?",
    flow: "Fluxo",
    mood: "Humor",
    symptoms: "Sintomas",
    temperature: "Temperatura basal (°C)",
    temperaturePlaceholder: "36,6",
    note: "Anotação",
  },

  settings: {
    theme: "Tema",
    themeA11y: (name) => `Tema ${name}`,
    language: "Idioma",
    languageAuto: "Automático",
    languageAutoHint: "No automático, é usado o idioma do seu celular.",
    directionTitle: "Abra o app novamente",
    directionBody:
      "A direção do layout (da direita para a esquerda / da esquerda para a direita) vai mudar quando você fechar e abrir o app de novo.",
    insights: "Observações do ciclo",
    insightsToggle: "Mostrar observações",
    insightsHint:
      "Se seus registros ficarem fora das faixas clínicas, você verá uma nota nas telas Hoje e Estatísticas. Nenhuma notificação é enviada.",
    lengths: "Durações padrão",
    lengthsHint: "Deixe em branco para calcular a partir dos seus registros.",
    cycleLength: "Duração do ciclo (dias)",
    periodLength: "Duração da menstruação (dias)",
    privacy: "Privacidade",
    appLock: "Bloqueio do app",
    appLockHint: "O bloqueio do seu celular (digital, rosto ou PIN) é exigido ao abrir ou voltar ao app.",
    noDeviceLock: "Primeiro configure um bloqueio de tela (PIN, padrão ou digital) nos ajustes do seu celular.",
    lockPromptOn: "Ativar bloqueio do app",
    lockPromptOff: "Desativar bloqueio do app",
    lockFailed: "Não foi possível alterar o bloqueio do app.",
    adPrivacy: "Opções de privacidade de anúncios",
    reminders: "Lembretes",
    beforePeriod: "Antes da menstruação começar",
    off: "Desligado",
    fertileStart: "Quando a janela fértil começar",
    remindersHint:
      "Os lembretes podem aparecer na tela de bloqueio. Se não quiser que outras pessoas vejam, oculte o texto: assim eles nunca mencionam menstruação ou fertilidade.",
    discreet: "Ocultar o texto dos lembretes",
    reminderTime: "Horário do lembrete",
    reminderTimeFree: (time) => `Fixo às ${time} na versão gratuita.`,
    pill: "Lembrete diário da pílula",
    pillHint: "Todos os dias, no horário que você escolher, chega uma notificação neutra.",
    pillTime: "Horário da pílula",
    premiumLocked: "Este recurso faz parte do Premium.",
    premiumTitle: "Premium",
    premiumActive: "Premium ativo. Obrigado!",
    premiumHint: "Sem anúncios, compartilhamento com parceiro, temas extras e lembretes avançados.",
    premiumCta: "Assinar Premium",
    devPremium: "Desenvolvedor: testar Premium",
    permissionDenied: "As notificações não estão permitidas. Permita notificações para o Döngüm nos ajustes do celular.",
    data: "Seus dados",
    dataHint:
      "Seus registros ficam salvos apenas neste celular e nunca são enviados a um servidor. Desinstalar o app apaga os registros; se o backup do seu celular estiver ativado, eles são restaurados em um novo aparelho.",
    exportData: "Exportar registros",
    exportHint:
      "Salve seus registros em um arquivo e envie para seu armazenamento na nuvem, seu e-mail ou seu novo celular. O arquivo não é criptografado e contém dados de saúde; guarde-o em um lugar de confiança.",
    exportTitle: "Backup do Döngüm",
    importData: "Restaurar de um arquivo",
    importTitle: "Restaurar este backup?",
    importBody: (cycles, logs) =>
      `Os registros deste celular serão apagados e substituídos por ${cycles} ciclos e ${logs} registros diários do arquivo. Isso não pode ser desfeito.`,
    importConfirm: "Restaurar",
    importDone: (cycles, logs) => `${cycles} ciclos e ${logs} registros diários restaurados.`,
    deleteAll: "Excluir todos os registros",
    deleteAllBody: "Todos os registros de ciclos e diários deste celular serão excluídos permanentemente. Isso não pode ser desfeito.",
  },

  pastPeriod: {
    title: "Adicionar menstruação anterior",
    intro:
      "Adicione as menstruações de que você se lembra. Toque no dia em que começou e depois no dia em que terminou. Se durou um dia só, toque duas vezes no mesmo dia.",
    pickStart: "Toque no dia em que começou.",
    pickEnd: "Agora toque no dia em que terminou.",
    save: "Salvar",
    saved: "Adicionada. Você pode adicionar outra se quiser.",
    existing: "Menstruação registrada",
    selected: "Selecionado",
  },

  lock: {
    prompt: "Desbloquear o Döngüm",
    locked: "Seus registros estão bloqueados.",
    unlock: "Desbloquear",
  },

  notifications: {
    channel: "Lembretes",
    period: "Há um dia se aproximando no seu calendário.",
    fertile: "Algo novo começa hoje no seu calendário.",
    pill: "Hora do seu lembrete diário.",
    periodSoon: (days) =>
      days === 1 ? "Falta 1 dia para a menstruação (estimativa)." : `Faltam ${days} dias para a menstruação (estimativa).`,
    fertileToday: "Sua janela fértil começa hoje (estimativa).",
  },

  premium: {
    title: "Döngüm Premium",
    subtitle: "Acompanhe seu ciclo sem anúncios e compartilhe com seu parceiro.",
    features: [
      { title: "Sem anúncios", body: "Você não verá anúncios em nenhuma tela." },
      {
        title: "Compartilhamento com parceiro",
        body: "Seu parceiro acompanha seu ciclo no próprio celular; você decide o que é compartilhado. Se um dos dois tiver Premium, ele é liberado para ambos. (Em breve)",
      },
      { title: "Temas extras", body: "Aurora e novos temas conforme forem chegando." },
      { title: "Lembretes avançados", body: "Escolha o horário dos lembretes e configure um lembrete diário da pílula." },
    ],
    monthly: "Mensal",
    yearly: "Anual",
    bestValue: "Melhor custo-benefício",
    priceFromStore: "Preço mostrado na loja",
    trial: "Os primeiros 7 dias são grátis. Cancele antes do fim do teste e você não será cobrada.",
    subscribe: "Teste 7 dias grátis",
    comingSoon: "As compras serão liberadas quando o app estiver publicado na loja.",
    restore: "Restaurar compras",
    terms:
      "Sua assinatura é renovada automaticamente ao fim de cada período até você cancelar. Cancele quando quiser nas configurações de assinaturas da loja.",
    active: "Premium ativo. Todos os recursos estão liberados.",
  },
};
