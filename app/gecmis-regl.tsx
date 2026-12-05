import { useMemo, useState } from "react";
import { I18nManager, Pressable, StyleSheet, Text, View } from "react-native";
import {
  addMonths,
  buildMonthGrid,
  getDayOfMonth,
  getMonth,
  getPeriodCycleForDate,
  getYear,
  inclusiveDayCount,
  MAX_PLAUSIBLE_PERIOD_LENGTH,
  type ISODate,
} from "@/core";
import { Body, Button, Card, ErrorText, Loading, Row, Screen } from "@/components/ui";
import { useI18n } from "@/i18n";
import { useAddPastPeriod, useCycleData, useToday } from "@/lib/data";
import { useTheme } from "@/lib/theme";

/**
 * Geçmiş regl ekleme: takvimde önce başlangıç, sonra bitiş gününe dokunulur.
 *
 * Kayıtlı regl günleri işaretli ve seçilemez; gelecek günler kapalı. Seçim
 * en uzun regl süresini aşarsa yeni bir başlangıç sayılır. Kaydedince ekran
 * açık kalır, peş peşe birkaç regl eklenebilir.
 */
export default function PastPeriodScreen() {
  const { t, format, errorText } = useI18n();
  const { palette } = useTheme();
  const today = useToday();
  const { data, isLoading } = useCycleData();
  const add = useAddPastPeriod();
  const [month, setMonth] = useState(() => ({ year: getYear(today), month: getMonth(today) }));
  const [start, setStart] = useState<ISODate | null>(null);
  const [end, setEnd] = useState<ISODate | null>(null);
  const [saved, setSaved] = useState(false);

  const weeks = useMemo(() => buildMonthGrid(month.year, month.month), [month]);

  if (isLoading || !data) return <Loading />;
  const cycles = data.cycles;
  const isLogged = (date: ISODate) => getPeriodCycleForDate(date, cycles, today) !== null;

  function pick(date: ISODate) {
    setSaved(false);
    add.reset();
    if (!start || end) {
      setStart(date);
      setEnd(null);
      return;
    }
    if (date < start || inclusiveDayCount(start, date) > MAX_PLAUSIBLE_PERIOD_LENGTH) {
      setStart(date);
      return;
    }
    setEnd(date);
  }

  function save() {
    if (!start || !end) return;
    add.mutate(
      { start, end },
      {
        onSuccess: () => {
          setStart(null);
          setEnd(null);
          setSaved(true);
        },
      },
    );
  }

  const inSelection = (date: ISODate) => start !== null && date >= start && date <= (end ?? start);
  const move = (delta: number) => setMonth((current) => addMonths(current.year, current.month, delta));

  return (
    <Screen edges={[]}>
      <Body>{t.pastPeriod.intro}</Body>

      <Row style={{ justifyContent: "space-between" }}>
        <Button variant="secondary" label={I18nManager.isRTL ? "›" : "‹"} onPress={() => move(-1)} />
        <Text style={{ color: palette.text, fontSize: 18, fontWeight: "700" }}>
          {format.month(month.year, month.month)}
        </Text>
        <Button variant="secondary" label={I18nManager.isRTL ? "‹" : "›"} onPress={() => move(1)} />
      </Row>

      <Card style={{ padding: 10, gap: 6 }}>
        <View style={styles.week}>
          {t.dates.weekdaysShort.map((label) => (
            <Text key={label} style={[styles.weekday, { color: palette.textMuted }]}>
              {label}
            </Text>
          ))}
        </View>
        {weeks.map((week) => (
          <View key={week[0]} style={styles.week}>
            {week.map((date) => {
              const outside = getMonth(date) !== month.month;
              const future = date > today;
              const logged = isLogged(date);
              const selected = inSelection(date);
              const disabled = future || logged;
              return (
                <Pressable
                  key={date}
                  disabled={disabled}
                  onPress={() => pick(date)}
                  style={styles.cell}
                  accessibilityLabel={format.date(date)}
                  accessibilityState={{ disabled, selected }}
                >
                  <View
                    style={[
                      styles.day,
                      {
                        backgroundColor: selected ? palette.brand : logged ? palette.period : "transparent",
                        opacity: outside || future ? 0.3 : 1,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: selected || logged ? palette.onBrand : palette.text,
                        fontWeight: selected ? "700" : "400",
                      }}
                    >
                      {getDayOfMonth(date)}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
      </Card>

      <Card style={{ gap: 8 }}>
        <Legend color={palette.period} label={t.pastPeriod.existing} />
        <Legend color={palette.brand} label={t.pastPeriod.selected} />
        {start && end ? (
          <Body>
            {`${format.date(start)} – ${format.date(end)} · ${t.common.days(inclusiveDayCount(start, end))}`}
          </Body>
        ) : (
          <Body muted>{start ? t.pastPeriod.pickEnd : t.pastPeriod.pickStart}</Body>
        )}
        <Button label={t.pastPeriod.save} disabled={!start || !end} loading={add.isPending} onPress={save} />
        {saved && <Body muted>{t.pastPeriod.saved}</Body>}
        <ErrorText message={add.error ? errorText(add.error) : null} />
      </Card>
    </Screen>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  const { palette } = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: color }} />
      <Text style={{ color: palette.text }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  week: { flexDirection: "row" },
  weekday: { flex: 1, textAlign: "center", fontSize: 12, fontWeight: "600" },
  cell: { flex: 1, alignItems: "center", paddingVertical: 3 },
  day: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
});
