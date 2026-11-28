import { gcm } from "@noble/ciphers/aes.js";
import { hmac } from "@noble/hashes/hmac.js";
import { sha256 } from "@noble/hashes/sha2.js";

/**
 * Partner paylaşımının şifrelemesi (uçtan uca).
 *
 * - Paylaşım anahtarı (32 bayt) sahibin telefonunda üretilir ve yalnızca
 *   davet koduyla partnere geçer. Sunucuya HİÇ gönderilmez; sunucu yalnızca
 *   şifreli baytları görür.
 * - Özet AES-256-GCM ile şifrelenir. Paylaşım kimliği "ek veri" (AAD) olarak
 *   bağlanır: bir paylaşımın şifreli özeti başka bir paylaşıma taşınamaz.
 * - Katılma kanıtı = HMAC-SHA256(anahtar, "dongum-join-v1"). Sunucu yalnızca
 *   kanıtın SHA-256 özetini saklar; davet kimliğini bilen ama anahtarı
 *   olmayan biri bağlanamaz, sunucu da kanıttan anahtarı çıkaramaz.
 *
 * Saf fonksiyonlar: rastgele baytlar çağıran taraftan gelir (telefonda
 * expo-crypto), böylece Node'da test edilebilir.
 */

export const KEY_BYTES = 32;
export const NONCE_BYTES = 12;
const JOIN_LABEL = new TextEncoder().encode("dongum-join-v1");
const INVITE_PREFIX = "DGM1";

// ── base64url (React Native'de Buffer yok) ─────────────────────────────────

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

export function toBase64Url(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes[i]!;
    const b = bytes[i + 1];
    const c = bytes[i + 2];
    out += ALPHABET[a >> 2]! + ALPHABET[((a & 3) << 4) | ((b ?? 0) >> 4)]!;
    if (b !== undefined) out += ALPHABET[((b & 15) << 2) | ((c ?? 0) >> 6)]!;
    if (c !== undefined) out += ALPHABET[c & 63]!;
  }
  return out;
}

export function fromBase64Url(text: string): Uint8Array {
  if (!/^[A-Za-z0-9_-]*$/.test(text) || text.length % 4 === 1) throw new Error("invalid base64url");
  const values = [...text].map((char) => ALPHABET.indexOf(char));
  const out: number[] = [];
  for (let i = 0; i < values.length; i += 4) {
    const [a, b, c, d] = [values[i]!, values[i + 1]!, values[i + 2], values[i + 3]];
    out.push((a << 2) | (b >> 4));
    if (c !== undefined) out.push(((b & 15) << 4) | (c >> 2));
    if (d !== undefined) out.push(((c! & 3) << 6) | d);
  }
  return new Uint8Array(out);
}

// ── Davet kodu ──────────────────────────────────────────────────────────────

function uuidToBytes(uuid: string): Uint8Array {
  const hex = uuid.replace(/-/g, "");
  if (!/^[0-9a-f]{32}$/.test(hex)) throw new Error("invalid uuid");
  return Uint8Array.from(hex.match(/../g)!.map((pair) => parseInt(pair, 16)));
}

function bytesToUuid(bytes: Uint8Array): string {
  const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export interface Invite {
  shareId: string;
  key: Uint8Array;
}

/** "DGM1.<paylaşım kimliği>.<anahtar>" — kopyalanıp yapıştırılabilen tek satır. */
export function encodeInvite({ shareId, key }: Invite): string {
  return `${INVITE_PREFIX}.${toBase64Url(uuidToBytes(shareId))}.${toBase64Url(key)}`;
}

/**
 * Davet kodunu çözer. Kullanıcı kodu bir mesajın içinden, bağlantıyla birlikte
 * ya da boşluklarla yapıştırabilir; kod metnin içinden bulunur. Geçersizse null.
 */
export function decodeInvite(text: string): Invite | null {
  const match = /DGM1\.([A-Za-z0-9_-]{22})\.([A-Za-z0-9_-]{43})/.exec(text);
  if (!match) return null;
  try {
    const id = fromBase64Url(match[1]!);
    const key = fromBase64Url(match[2]!);
    if (id.length !== 16 || key.length !== KEY_BYTES) return null;
    return { shareId: bytesToUuid(id), key };
  } catch {
    return null;
  }
}

// ── Katılma kanıtı ──────────────────────────────────────────────────────────

export function joinProof(key: Uint8Array): Uint8Array {
  return hmac(sha256, key, JOIN_LABEL);
}

export function joinVerifier(key: Uint8Array): Uint8Array {
  return sha256(joinProof(key));
}

// ── Özet şifreleme ──────────────────────────────────────────────────────────

export interface SealedSnapshot {
  nonce: string;
  ciphertext: string;
}

export function sealSnapshot(plaintext: string, key: Uint8Array, shareId: string, nonce: Uint8Array): SealedSnapshot {
  if (nonce.length !== NONCE_BYTES) throw new Error("invalid nonce");
  const cipher = gcm(key, nonce, uuidToBytes(shareId));
  const ciphertext = cipher.encrypt(new TextEncoder().encode(plaintext));
  return { nonce: toBase64Url(nonce), ciphertext: toBase64Url(ciphertext) };
}

/** Şifreyi çözer. Anahtar yanlışsa ya da veri değiştirilmişse hata fırlatır. */
export function openSnapshot(sealed: SealedSnapshot, key: Uint8Array, shareId: string): string {
  const cipher = gcm(key, fromBase64Url(sealed.nonce), uuidToBytes(shareId));
  return new TextDecoder().decode(cipher.decrypt(fromBase64Url(sealed.ciphertext)));
}
