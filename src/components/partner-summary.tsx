import { Text, View } from "react-native";
import { Body } from "@/components/ui";
import { useI18n } from "@/i18n";
import type { PartnerView } from "@/lib/partner/api";
import { phaseColor, useTheme } from "@/lib/theme";

/**
 * Partnerin döngü özeti (izleyen telefonda). Yalnızca paylaşılan alanları
 * gösterir; özet her zaman "tahmin" olarak sunulur.
 */
export function PartnerSummary({ view }: { view: PartnerView }) {
  const { t, format } = useI18n();
  const { palette } = useTheme();

  if (view.unreadable) return <Body muted>{t.partner.unreadable}</Body>;
  const snapshot = view.snapshot;
  if (!snapshot) return <Body muted>{t.partner.noSnapshot}</Body>;

  return (
    <View style={{ gap: 6 }}>
      {snapshot.phase && (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: phaseColor(palette, snapshot.phase) }} />
          <Text style={{ color: palette.text, fontSize: 16, fontWeight: "600" }}>
            {t.labels.phase[snapshot.phase]}
            {snapshot.cycleDay ? ` · ${t.partner.cycleDay(snapshot.cycleDay)}` : ""}
          </Text>
        </View>
      )}
      {snapshot.isOnPeriod && <Body>{t.partner.onPeriod}</Body>}
      {snapshot.nextPeriod && (
        <Body>
          {`${t.partner.nextPeriod}: ${format.shortDate(snapshot.nextPeriod.earliest)} – ${format.shortDate(snapshot.nextPeriod.latest)}`}
        </Body>
      )}
      {snapshot.fertileWindow && (
        <Body>
          {`${t.partner.fertile}: ${format.shortDate(snapshot.fertileWindow.start)} – ${format.shortDate(snapshot.fertileWindow.end)}`}
        </Body>
      )}
      {snapshot.mood && <Body>{t.partner.mood + t.labels.mood[snapshot.mood]}</Body>}
      {snapshot.symptoms.length > 0 && (
        <Body>{t.partner.symptoms + snapshot.symptoms.map((symptom) => t.labels.symptom[symptom]).join(", ")}</Body>
      )}
      {view.updatedAt && <Body muted>{t.partner.updated(format.date(view.updatedAt.slice(0, 10)))}</Body>}
    </View>
  );
}
