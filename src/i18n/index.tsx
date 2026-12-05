import { useLocales } from "expo-localization";
import { LocaleProvider } from "expo-router";
import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { Alert, I18nManager, Platform } from "react-native";
import { ar } from "./ar";
import { de } from "./de";
import { en } from "./en";
import { enGB } from "./en-gb";
import { es } from "./es";
import {
  createFormatters,
  describeError,
  resolveLocale,
  RTL_LOCALES,
  type Formatters,
  type LanguagePreference,
  type Locale,
} from "./format";
import { fr } from "./fr";
import { it } from "./it";
import { ptBR } from "./pt-br";
import { tr, type Messages } from "./tr";

/**
 * Çoklu dil.
 *
 * Dil seçimi ayarlardan gelir: "auto" telefonun dilini izler (desteklenmeyen
 * dillerde İngilizce), ya da kullanıcı elle seçer. Metinler her dilin tip
 * güvenli sözlüğünden okunur; yapı `tr.ts` ile aynı olmak zorunda.
 */

export const DICTIONARIES: Record<Locale, Messages> = {
  tr,
  en,
  "en-GB": enGB,
  es,
  "pt-BR": ptBR,
  de,
  fr,
  it,
  ar,
};

interface I18nValue {
  locale: Locale;
  t: Messages;
  format: Formatters;
  /** Hata nesnesini seçili dilde metne çevirir. */
  errorText: (error: unknown, fallback?: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

/**
 * Sağdan sola düzen React Native'de yalnızca uygulama yeniden açılınca
 * değişir. Seçilen dilin yönü mevcut düzenle uyuşmuyorsa bir sonraki açılış
 * için ayarlanır ve kullanıcıya uygulamayı yeniden açması söylenir. Telefon
 * dili zaten Arapçaysa düzen baştan sağdan soladır, uyarı çıkmaz.
 */
function useLayoutDirection(locale: Locale, t: Messages) {
  useEffect(() => {
    if (Platform.OS === "web") return;
    const rtl = RTL_LOCALES.has(locale);
    if (I18nManager.isRTL === rtl) return;
    I18nManager.allowRTL(rtl);
    I18nManager.forceRTL(rtl);
    Alert.alert(t.settings.directionTitle, t.settings.directionBody);
  }, [locale, t]);
}

export function I18nProvider({ preference, children }: { preference: LanguagePreference; children: ReactNode }) {
  // Telefon dili değişince (Android'de uygulama açıkken de olabilir) yeniden çizilir.
  const device = useLocales()[0];
  const locale = resolveLocale(preference, device?.languageCode ?? null, device?.regionCode ?? null);

  const value = useMemo<I18nValue>(() => {
    const t = DICTIONARIES[locale];
    return {
      locale,
      t,
      format: createFormatters(t),
      errorText: (error, fallback) => describeError(t, error, fallback),
    };
  }, [locale]);

  useLayoutDirection(locale, value.t);

  return (
    <I18nContext.Provider value={value}>
      {/* Gezinme bileşenleri (başlık, geri düğmesi, geçişler) o anki gerçek düzene uyar. */}
      <LocaleProvider direction={I18nManager.isRTL ? "rtl" : "ltr"}>{children}</LocaleProvider>
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider.");
  return value;
}

export * from "./format";
export type { Messages };
