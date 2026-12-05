import { en } from "./en";
import type { Messages } from "./tr";

/**
 * English (UK). Metinler ABD İngilizcesiyle aynı; yalnızca tarih ve saat
 * biçimi farklı ("26 November 2026", "26 Nov", 24 saat). İleride yazım
 * farkı olan bir metin eklenirse buraya yazılır.
 */
export const enGB: Messages = {
  ...en,
  dates: {
    ...en.dates,
    long: (day, month, year) => `${day} ${month} ${year}`,
    short: (day, month) => `${day} ${month.slice(0, 3)}`,
    time: (hour) => `${String(hour).padStart(2, "0")}:00`,
  },
};
