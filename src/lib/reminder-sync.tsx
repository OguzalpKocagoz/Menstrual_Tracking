import { useEffect } from "react";
import { useI18n } from "@/i18n";
import { useCycleData, useToday } from "./data";
import { usePremium } from "./premium";
import { DEFAULT_PERIOD_REMINDER_DAYS, DEFAULT_REMINDER_HOUR, planReminders } from "./reminder-plan";
import { requestReminderPermission, syncReminders } from "./reminders";
import { useSettings } from "./settings";

/**
 * Hatırlatmaları veriyle eşit tutar: döngü kaydı, ayar ya da gün değişince
 * plan yeniden hesaplanır ve zamanlanmış bildirimler baştan kurulur.
 * Ekranda bir şey çizmez.
 */
export function ReminderSync() {
  const { settings, setReminders, markRemindersPrompted } = useSettings();
  const { data } = useCycleData();
  const today = useToday();
  const { t } = useI18n();
  const { featuresUnlocked } = usePremium();
  const { reminderPeriodDays, reminderFertile, discreetReminders, remindersPrompted } = settings;
  const hasCycles = (data?.cycles.length ?? 0) > 0;

  // İlk döngü kaydından sonra bildirim izni bir kez otomatik istenir; verilirse
  // "adetten 2 gün önce" hatırlatması açılır. Kullanıcı daha önce bir
  // hatırlatma seçtiyse onun seçimine dokunulmaz. Reddederse bir daha sorulmaz.
  useEffect(() => {
    if (remindersPrompted || !hasCycles) return;
    markRemindersPrompted();
    requestReminderPermission(t.notifications.channel)
      .then((granted) => {
        if (granted && reminderPeriodDays === null) setReminders(DEFAULT_PERIOD_REMINDER_DAYS, reminderFertile);
      })
      .catch(() => {});
  }, [remindersPrompted, hasCycles, markRemindersPrompted, setReminders, reminderPeriodDays, reminderFertile, t]);

  // Saat seçimi ve hap hatırlatması premium: abonelik bitince sessizce
  // ücretsiz davranışa döner (sabit saat, hap yok), kayıtlı tercih silinmez.
  const hour = featuresUnlocked ? settings.reminderHour : DEFAULT_REMINDER_HOUR;
  const pillHour = featuresUnlocked && settings.pillReminder ? settings.pillHour : null;

  useEffect(() => {
    if (!data) return;
    const plan = planReminders(data.cycles, today, {
      periodDaysBefore: reminderPeriodDays,
      fertile: reminderFertile,
    });
    // Zamanlama başarısız olursa uygulama çalışmaya devam eder; bir sonraki
    // değişiklikte yeniden denenir.
    syncReminders(
      plan,
      { hour, pillHour },
      {
        title: t.common.appName,
        channel: t.notifications.channel,
        body: discreetReminders
          ? { period: t.notifications.period, fertile: t.notifications.fertile, pill: t.notifications.pill }
          : {
              period: t.notifications.periodSoon(reminderPeriodDays ?? DEFAULT_PERIOD_REMINDER_DAYS),
              fertile: t.notifications.fertileToday,
              pill: t.notifications.pill,
            },
      },
    ).catch(() => {});
    // Dil değişince zamanlanmış bildirimler de yeni dilde yeniden kurulur.
  }, [data, today, reminderPeriodDays, reminderFertile, discreetReminders, hour, pillHour, t]);

  return null;
}
