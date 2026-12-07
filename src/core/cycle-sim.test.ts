import { describe, expect, it } from "vitest";
import { buildDayMarkers } from "./calendar";
import { addDays } from "./date";
import { buildCycleOverview, getCurrentCycle, getExtendableCycle, isTooSoonForNewPeriod } from "./predict";
import type { Cycle } from "./types";

/**
 * Hızlandırılmış kullanım simülasyonu: bir kullanıcının aylarca uygulamayı
 * her gün açtığı varsayılır, butonlara bastığı günlerde kayıtlar değişir ve
 * her gün ana ekranın gördüğü özet kendi içinde tutarlı mı diye bakılır.
 */

type Action =
  | { day: number; op: "start" | "end" | "undo" | "extend" }
  | { day: number; op: "past"; start: number; end: number };

const PHASE_ORDER = ["menstrual", "follicular", "ovulation", "luteal"];
const BASE = "2026-01-01";

function simulate(name: string, actions: Action[], totalDays: number): string[] {
  let cycles: Cycle[] = [];
  let id = 0;
  const issues: string[] = [];
  let previous: ReturnType<typeof buildCycleOverview> | null = null;

  for (let day = 0; day < totalDays; day++) {
    const today = addDays(BASE, day);
    for (const action of actions.filter((item) => item.day === day)) {
      if (action.op === "start") {
        // Uygulama aynı gün ikinci başlangıcı yok sayar, çok yakın başlangıcı reddeder.
        if (!cycles.some((cycle) => cycle.startDate === today) && !isTooSoonForNewPeriod(today, cycles)) {
          cycles.push({ id: `c${id++}`, startDate: today, periodEndDate: null });
        }
      } else if (action.op === "end") {
        const latest = [...cycles].sort((a, b) => (a.startDate < b.startDate ? 1 : -1))[0];
        cycles = cycles.map((cycle) => (cycle.id === latest?.id ? { ...cycle, periodEndDate: today } : cycle));
      } else if (action.op === "extend") {
        const cycle = getExtendableCycle(today, cycles);
        if (!cycle) issues.push(`${name} ${today}: uzatılabilecek regl yok`);
        cycles = cycles.map((item) => (item.id === cycle?.id ? { ...item, periodEndDate: today } : item));
      } else if (action.op === "undo") {
        const current = getCurrentCycle(cycles, today);
        cycles = cycles.map((cycle) => (cycle.id === current?.id ? { ...cycle, periodEndDate: null } : cycle));
      } else {
        cycles.push({
          id: `p${id++}`,
          startDate: addDays(BASE, action.start),
          periodEndDate: addDays(BASE, action.end),
        });
      }
    }

    const overview = buildCycleOverview(cycles, today);
    const marker = buildDayMarkers([today], { cycles, today }).get(today);
    const tag = `${name} ${today} (döngü günü ${overview.cycleDay})`;
    const sameCycle = previous !== null && previous.currentCycleStart === overview.currentCycleStart;

    if (overview.phase && (overview.phase === "menstrual") !== overview.isOnPeriod) {
      issues.push(`${tag}: faz ${overview.phase}, regl ${overview.isOnPeriod}`);
    }
    if (sameCycle && previous?.phase && overview.phase &&
        PHASE_ORDER.indexOf(overview.phase) < PHASE_ORDER.indexOf(previous.phase)) {
      issues.push(`${tag}: faz geri gitti ${previous.phase} → ${overview.phase}`);
    }
    if (sameCycle && previous?.daysUntilNextPeriod != null && overview.daysUntilNextPeriod != null &&
        overview.daysUntilNextPeriod !== previous.daysUntilNextPeriod - 1) {
      issues.push(`${tag}: geri sayım ${previous.daysUntilNextPeriod} → ${overview.daysUntilNextPeriod}`);
    }
    if (overview.isFertileToday && overview.phase === "luteal") {
      issues.push(`${tag}: luteal fazda doğurgan`);
    }
    if (marker?.inPeriod !== overview.isOnPeriod) issues.push(`${tag}: takvim regl ≠ ana ekran`);
    if (marker?.fertile !== overview.isFertileToday) issues.push(`${tag}: takvim doğurgan ≠ ana ekran`);

    previous = overview;
  }
  return issues;
}

describe("döngü simülasyonu", () => {
  it.each<[string, Action[], number]>([
    ["8 gün süren regl", [{ day: 0, op: "start" }, { day: 7, op: "end" }, { day: 28, op: "start" }, { day: 33, op: "end" }], 70],
    ["bitir, geri al, sonra bitir", [{ day: 0, op: "start" }, { day: 4, op: "end" }, { day: 4, op: "undo" }, { day: 7, op: "end" }], 40],
    ["bitirmeyi unutan", [{ day: 0, op: "start" }, { day: 28, op: "start" }], 60],
    ["12 gün geciken", [{ day: 0, op: "start" }, { day: 4, op: "end" }, { day: 40, op: "start" }, { day: 44, op: "end" }], 80],
    ["erken gelen (20. gün)", [{ day: 0, op: "start" }, { day: 4, op: "end" }, { day: 20, op: "start" }, { day: 24, op: "end" }], 60],
    ["geçmiş eklenmiş düzensiz", [
      { day: 0, op: "past", start: -90, end: -86 },
      { day: 0, op: "past", start: -55, end: -51 },
      { day: 0, op: "past", start: -25, end: -20 },
      { day: 5, op: "start" }, { day: 10, op: "end" },
    ], 70],
    ["bitti dedi, 2 gün daha sürdü", [{ day: 0, op: "start" }, { day: 3, op: "end" }, { day: 4, op: "extend" }, { day: 5, op: "extend" }, { day: 30, op: "start" }], 50],
    ["bittikten sonra yanlışlıkla başladı", [{ day: 0, op: "start" }, { day: 4, op: "end" }, { day: 6, op: "start" }, { day: 9, op: "start" }, { day: 29, op: "start" }], 50],
    ["12 günü aşan açık regl", [{ day: 0, op: "start" }], 20],
    ["22 günlük kısa döngü", [
      { day: 0, op: "past", start: -44, end: -40 },
      { day: 0, op: "past", start: -22, end: -18 },
      { day: 0, op: "start" }, { day: 6, op: "end" },
    ], 30],
  ])("%s", (name, actions, days) => {
    expect(simulate(name, actions, days)).toEqual([]);
  });

  it("rastgele 60 kullanıcı", { timeout: 60_000 }, () => {
    let seed = 7;
    const random = (min: number, max: number) => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return min + (seed % (max - min + 1));
    };
    const issues: string[] = [];
    for (let user = 0; user < 60; user++) {
      const actions: Action[] = [];
      let day = 0;
      while (day < 200) {
        actions.push({ day, op: "start" });
        const lastDay = day + random(2, 10) - 1;
        const behaviour = random(0, 9);
        if (behaviour < 7) actions.push({ day: lastDay, op: "end" });
        if (behaviour === 8) {
          actions.push({ day: lastDay - 1, op: "end" }, { day: lastDay, op: "extend" }, { day: lastDay + 2, op: "start" });
        }
        if (behaviour === 7) {
          actions.push({ day: lastDay, op: "end" }, { day: lastDay, op: "undo" }, { day: lastDay + 1, op: "end" });
        }
        // Çoğu döngü 21–40 gün; arada bir uzun gecikme.
        day += random(0, 9) === 0 ? random(45, 70) : random(21, 40);
      }
      issues.push(...simulate(`kullanıcı ${user}`, actions, 240));
    }
    expect(issues.slice(0, 10)).toEqual([]);
  });
});
