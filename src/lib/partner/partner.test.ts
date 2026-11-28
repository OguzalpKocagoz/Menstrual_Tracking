import { randomBytes } from "node:crypto";
import { describe, expect, it } from "vitest";
import type { Cycle, DailyLog } from "@/core";
import {
  decodeInvite,
  encodeInvite,
  fromBase64Url,
  joinProof,
  joinVerifier,
  openSnapshot,
  sealSnapshot,
  toBase64Url,
} from "./crypto";
import { buildSnapshot, parseSnapshot } from "./snapshot";

const bytes = (n: number) => new Uint8Array(randomBytes(n));
const SHARE = "3f2b8c1e-9a4d-4e6f-8b21-7c5d0e9f1a2b";

describe("base64url", () => {
  it("her uzunlukta gidip gelir", () => {
    for (let n = 0; n < 40; n++) {
      const data = bytes(n);
      expect(fromBase64Url(toBase64Url(data))).toEqual(data);
      expect(toBase64Url(data)).toBe(Buffer.from(data).toString("base64url"));
    }
  });
});

describe("davet kodu", () => {
  it("kodlanıp çözülür; mesajın içinden bulunur", () => {
    const key = bytes(32);
    const code = encodeInvite({ shareId: SHARE, key });
    expect(code).toMatch(/^DGM1\./);
    expect(decodeInvite(code)).toEqual({ shareId: SHARE, key });
    expect(decodeInvite(`Selam! Kodum: ${code} \nDöngüm'de yapıştır.`)).toEqual({ shareId: SHARE, key });
  });

  it("bozuk kodu reddeder", () => {
    expect(decodeInvite("DGM1.kısa.kod")).toBeNull();
    expect(decodeInvite("rastgele metin")).toBeNull();
  });
});

describe("şifreleme", () => {
  it("doğru anahtar ve paylaşımla açılır", () => {
    const key = bytes(32);
    const sealed = sealSnapshot('{"v":1}', key, SHARE, bytes(12));
    expect(openSnapshot(sealed, key, SHARE)).toBe('{"v":1}');
  });

  it("yanlış anahtar, başka paylaşım ya da değiştirilmiş veriyle açılmaz", () => {
    const key = bytes(32);
    const sealed = sealSnapshot('{"v":1}', key, SHARE, bytes(12));
    expect(() => openSnapshot(sealed, bytes(32), SHARE)).toThrow();
    expect(() => openSnapshot(sealed, key, "00000000-0000-4000-8000-000000000000")).toThrow();
    const tampered = { ...sealed, ciphertext: toBase64Url(fromBase64Url(sealed.ciphertext).map((b, i) => (i === 0 ? b ^ 1 : b))) };
    expect(() => openSnapshot(tampered, key, SHARE)).toThrow();
  });

  it("katılma kanıtı anahtara bağlı ve sunucu tarafıyla uyumlu", () => {
    const key = bytes(32);
    expect(joinProof(key)).toHaveLength(32);
    expect(joinVerifier(key)).toHaveLength(32);
    expect(toBase64Url(joinProof(key))).toBe(toBase64Url(joinProof(key)));
    expect(toBase64Url(joinProof(key))).not.toBe(toBase64Url(joinProof(bytes(32))));
  });
});

describe("özet", () => {
  const cycles: Cycle[] = [
    { id: "a", startDate: "2026-10-01", periodEndDate: "2026-10-05", notes: "gizli not", predictedStartDate: null },
    { id: "b", startDate: "2026-10-29", periodEndDate: "2026-11-02", notes: null, predictedStartDate: null },
  ];
  const logs: DailyLog[] = [
    { date: "2026-11-10", flow: "light", mood: "low", symptoms: ["cramps"], notes: "özel not", temperatureC: 36.7 },
  ];

  it("notları, sıcaklığı ve kanama yoğunluğunu asla içermez", () => {
    const json = JSON.stringify(buildSnapshot(cycles, logs, "2026-11-10", true));
    expect(json).not.toContain("gizli not");
    expect(json).not.toContain("özel not");
    expect(json).not.toContain("36.7");
    expect(json).not.toContain("light");
  });

  it("ruh hâli ve belirtiler yalnızca izinle eklenir", () => {
    expect(buildSnapshot(cycles, logs, "2026-11-10", false)).toMatchObject({ mood: null, symptoms: [] });
    expect(buildSnapshot(cycles, logs, "2026-11-10", true)).toMatchObject({ mood: "low", symptoms: ["cramps"] });
  });

  it("gidip gelir ve bilinmeyen alanları ayıklar", () => {
    const snapshot = buildSnapshot(cycles, logs, "2026-11-10", true);
    expect(parseSnapshot(JSON.stringify(snapshot))).toEqual(snapshot);
    const hostile = JSON.stringify({ ...snapshot, phase: "kötü", symptoms: ["cramps", "<script>"], mood: 5 });
    expect(parseSnapshot(hostile)).toMatchObject({ phase: null, symptoms: ["cramps"], mood: null });
    expect(parseSnapshot('{"v":2}')).toBeNull();
    expect(parseSnapshot("bozuk")).toBeNull();
  });
});
