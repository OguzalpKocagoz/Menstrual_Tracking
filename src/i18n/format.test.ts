import { describe, expect, it } from "vitest";
import { UserError } from "@/core";
import { ar } from "./ar";
import { de } from "./de";
import { en } from "./en";
import { enGB } from "./en-gb";
import { es } from "./es";
import { createFormatters, describeError, formatDecimal, LOCALES, resolveLocale } from "./format";
import { fr } from "./fr";
import { it as itMessages } from "./it";
import { ptBR } from "./pt-br";
import { tr } from "./tr";

const ALL = { tr, en, "en-GB": enGB, es, "pt-BR": ptBR, de, fr, it: itMessages, ar };

describe("resolveLocale", () => {
  it("otomatikte desteklenen telefon dilini, diğer dillerde İngilizceyi seçer", () => {
    expect(resolveLocale("auto", "tr")).toBe("tr");
    expect(resolveLocale("auto", "en")).toBe("en");
    expect(resolveLocale("auto", "de")).toBe("de");
    expect(resolveLocale("auto", "ar")).toBe("ar");
    expect(resolveLocale("auto", "ja")).toBe("en");
    expect(resolveLocale("auto", null)).toBe("en");
  });

  it("bölgeye göre İngiliz İngilizcesi, Portekizcede Brezilya", () => {
    expect(resolveLocale("auto", "en", "GB")).toBe("en-GB");
    expect(resolveLocale("auto", "en", "AU")).toBe("en-GB");
    expect(resolveLocale("auto", "en", "US")).toBe("en");
    expect(resolveLocale("auto", "pt", "PT")).toBe("pt-BR");
  });

  it("elle seçilen dil telefon dilini ezer", () => {
    expect(resolveLocale("tr", "en")).toBe("tr");
    expect(resolveLocale("en", "tr")).toBe("en");
  });
});

describe("tarih biçimleri", () => {
  const trFormat = createFormatters(tr);
  const enFormat = createFormatters(en);

  it("Türkçe", () => {
    expect(trFormat.date("2026-11-26")).toBe("26 Kasım 2026");
    expect(trFormat.shortDate("2026-11-26")).toBe("26 Kasım");
    expect(trFormat.month(2026, 2)).toBe("Şubat 2026");
  });

  it("İngilizce", () => {
    expect(enFormat.date("2026-11-26")).toBe("November 26, 2026");
    expect(enFormat.shortDate("2026-11-26")).toBe("Nov 26");
    expect(enFormat.month(2026, 2)).toBe("February 2026");
  });

  it("göreli günler", () => {
    expect([0, 1, -1, 5, -3].map(trFormat.relativeDays)).toEqual([
      "bugün",
      "yarın",
      "dün",
      "5 gün sonra",
      "3 gün önce",
    ]);
    expect([0, 1, -1, 5, -1 * 1].map(enFormat.relativeDays)).toEqual([
      "today",
      "tomorrow",
      "yesterday",
      "in 5 days",
      "yesterday",
    ]);
    expect(enFormat.relativeDays(-3)).toBe("3 days ago");
  });
});

describe("diğer diller", () => {
  it("tarih biçimleri", () => {
    expect(createFormatters(enGB).date("2026-11-26")).toBe("26 November 2026");
    expect(createFormatters(de).date("2026-11-26")).toBe("26. November 2026");
    expect(createFormatters(es).month(2026, 2)).toBe("Febrero de 2026");
    expect(createFormatters(fr).shortDate("2026-07-01")).toBe("1er juil.");
  });

  it("Arapça sayı biçimleri", () => {
    expect([1, 2, 3, 10, 11, 100].map(ar.common.days)).toEqual([
      "يوم واحد",
      "يومان",
      "3 أيام",
      "10 أيام",
      "11 يومًا",
      "100 يوم",
    ]);
  });

  it("ondalık ayracı dile göre", () => {
    expect(formatDecimal(1.84, "tr")).toBe("1,8");
    expect(formatDecimal(1.84, "en")).toBe("1.8");
    expect(formatDecimal(2, "de")).toBe("2");
  });

  it("her dilin bir sözlüğü var", () => {
    expect(Object.keys(ALL).sort()).toEqual([...LOCALES].sort());
  });
});

describe("describeError", () => {
  it("kullanıcı hatasını seçili dilde, parametreleriyle yazar", () => {
    const error = new UserError("lengthRange", { field: "periodLength", min: 1, max: 12 });
    expect(describeError(tr, error)).toBe("Regl süresi 1–12 gün arasında olmalı.");
    expect(describeError(en, error)).toBe("Period length must be between 1 and 12 days.");
    expect(describeError(en, new UserError("periodTooLong", { max: 12 }))).toBe(
      "A period can't be longer than 12 days.",
    );
  });

  it("beklenmeyen hatanın ham metnini göstermez", () => {
    const raw = new Error("SQLITE_IOERR /data/data/...");
    expect(describeError(tr, raw)).toBe(tr.errors.unexpected);
    expect(describeError(en, raw, "Fallback")).toBe("Fallback");
  });
});

describe("sözlükler", () => {
  it("hiçbir sözlükte boş metin yok", () => {
    const empty: string[] = [];
    const walk = (value: unknown, path: string) => {
      if (typeof value === "string" && value.trim() === "") empty.push(path);
      else if (value && typeof value === "object") {
        for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`);
      }
    };
    for (const [name, messages] of Object.entries(ALL)) walk(messages, name);
    expect(empty).toEqual([]);
  });
});
