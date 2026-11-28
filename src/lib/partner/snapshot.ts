import {
  buildCycleOverview,
  getPredictionWindow,
  isISODate,
  MOODS,
  SYMPTOMS,
  type Cycle,
  type CyclePhase,
  type DailyLog,
  type ISODate,
  type Mood,
  type PredictionConfidence,
  type Symptom,
} from "@/core";

/**
 * Partnerle paylaşılan döngü özeti.
 *
 * Bilerek az bilgi: ham kayıtlar, geçmiş döngüler, notlar, sıcaklık ve
 * kanama yoğunluğu GİTMEZ. Yalnızca bugünkü durum ve yaklaşan tarihler.
 * Ruh hâli ve belirtiler yalnızca sahibi açıkça izin verirse eklenir.
 * Özet sahibin telefonunda hesaplanır ve şifrelenerek gönderilir.
 */
export interface PartnerSnapshot {
  v: 1;
  /** Özetin hesaplandığı gün (sahibin telefonundaki "bugün"). */
  today: ISODate;
  cycleDay: number | null;
  phase: CyclePhase | null;
  isOnPeriod: boolean;
  nextPeriod: { earliest: ISODate; likely: ISODate; latest: ISODate } | null;
  fertileWindow: { start: ISODate; end: ISODate; ovulation: ISODate } | null;
  confidence: PredictionConfidence | null;
  /** Yalnızca sahibi izin verdiyse ve bugün kayıt varsa. */
  mood: Mood | null;
  symptoms: Symptom[];
}

export function buildSnapshot(
  cycles: readonly Cycle[],
  logs: readonly DailyLog[],
  today: ISODate,
  shareMood: boolean,
): PartnerSnapshot {
  const overview = buildCycleOverview(cycles, today);
  const next = overview.nextPeriod;
  const window = next ? getPredictionWindow(next, overview.stats) : null;
  const todayLog = shareMood ? (logs.find((log) => log.date === today) ?? null) : null;

  return {
    v: 1,
    today,
    cycleDay: overview.cycleDay,
    phase: overview.phase,
    isOnPeriod: overview.isOnPeriod,
    nextPeriod: window ? { earliest: window.earliest, likely: window.likely, latest: window.latest } : null,
    fertileWindow: next
      ? { start: next.fertileWindowStart, end: next.fertileWindowEnd, ovulation: next.ovulationDate }
      : null,
    confidence: next?.confidence ?? null,
    mood: todayLog?.mood ?? null,
    symptoms: todayLog?.symptoms ?? [],
  };
}

const PHASES: readonly CyclePhase[] = ["menstrual", "follicular", "ovulation", "luteal"];
const CONFIDENCES: readonly PredictionConfidence[] = ["low", "medium", "high"];

const isDate = (value: unknown): value is ISODate => typeof value === "string" && isISODate(value);
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Partnerin telefonunda çözülen özeti doğrular. Şifre doğru olsa da içerik
 * başka (ör. daha yeni) bir sürümden gelebilir; tanınmayan biçim null döner,
 * ekran "güncelleme gerekiyor" der, çökmez.
 */
export function parseSnapshot(text: string): PartnerSnapshot | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  if (!isRecord(raw) || raw.v !== 1 || !isDate(raw.today)) return null;

  const next = raw.nextPeriod;
  const fertile = raw.fertileWindow;
  return {
    v: 1,
    today: raw.today,
    cycleDay: typeof raw.cycleDay === "number" && raw.cycleDay > 0 ? Math.round(raw.cycleDay) : null,
    phase: PHASES.includes(raw.phase as CyclePhase) ? (raw.phase as CyclePhase) : null,
    isOnPeriod: raw.isOnPeriod === true,
    nextPeriod:
      isRecord(next) && isDate(next.earliest) && isDate(next.likely) && isDate(next.latest)
        ? { earliest: next.earliest, likely: next.likely, latest: next.latest }
        : null,
    fertileWindow:
      isRecord(fertile) && isDate(fertile.start) && isDate(fertile.end) && isDate(fertile.ovulation)
        ? { start: fertile.start, end: fertile.end, ovulation: fertile.ovulation }
        : null,
    confidence: CONFIDENCES.includes(raw.confidence as PredictionConfidence)
      ? (raw.confidence as PredictionConfidence)
      : null,
    mood: MOODS.includes(raw.mood as Mood) ? (raw.mood as Mood) : null,
    symptoms: Array.isArray(raw.symptoms)
      ? raw.symptoms.filter((value): value is Symptom => SYMPTOMS.includes(value as Symptom))
      : [],
  };
}
