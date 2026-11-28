import Constants from "expo-constants";
import { getRandomBytes } from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import {
  decodeInvite,
  encodeInvite,
  fromBase64Url,
  joinProof,
  joinVerifier,
  KEY_BYTES,
  NONCE_BYTES,
  openSnapshot,
  sealSnapshot,
  toBase64Url,
} from "./crypto";
import { parseSnapshot, type PartnerSnapshot } from "./snapshot";

/**
 * Partner sunucusuyla konuşma ve anahtar saklama.
 *
 * Cihaz anahtarı (token) ve paylaşım anahtarları telefonun güvenli kasasında
 * (Android Keystore / iOS Keychain) tutulur; uygulama silinince gider.
 * Sağlık verisi sunucuya yalnızca şifreli gider (bkz. crypto.ts).
 */

export type PartnerErrorCode =
  | "notConfigured"
  | "network"
  | "invalidInvite"
  | "alreadyJoined"
  | "ownInvite"
  | "gone"
  | "unauthorized"
  | "rateLimited"
  | "unknown";

export class PartnerError extends Error {
  constructor(readonly code: PartnerErrorCode) {
    super(code);
    this.name = "PartnerError";
  }
}

/** app.json → extra.apiUrl. Boşsa özellik henüz etkin değildir. */
export function apiUrl(): string | null {
  const value = (Constants.expoConfig?.extra as { apiUrl?: unknown } | undefined)?.apiUrl;
  return typeof value === "string" && value.startsWith("https://") ? value.replace(/\/$/, "") : null;
}

export function isPartnerAvailable(): boolean {
  return apiUrl() !== null;
}

// ── Güvenli kasa ────────────────────────────────────────────────────────────

const KEYS = { device: "partner.device", owner: "partner.owner", partner: "partner.partner" } as const;

interface DeviceCredentials {
  deviceId: string;
  token: string;
}

/** Bir paylaşımın yerel kaydı: kimliği ve şifre anahtarı. */
export interface ShareSecret {
  shareId: string;
  key: string;
}

async function readJson<T>(key: string): Promise<T | null> {
  const value = await SecureStore.getItemAsync(key);
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

async function writeJson(key: string, value: unknown | null): Promise<void> {
  if (value === null) await SecureStore.deleteItemAsync(key);
  else await SecureStore.setItemAsync(key, JSON.stringify(value));
}

export const loadOwnerShare = () => readJson<ShareSecret>(KEYS.owner);
export const loadPartnerShare = () => readJson<ShareSecret>(KEYS.partner);

// ── HTTP ────────────────────────────────────────────────────────────────────

async function request<T>(method: string, path: string, options: { token?: string; body?: unknown } = {}): Promise<T> {
  const base = apiUrl();
  if (!base) throw new PartnerError("notConfigured");
  let response: Response;
  try {
    response = await fetch(base + path, {
      method,
      headers: {
        ...(options.token ? { authorization: `Bearer ${options.token}` } : {}),
        ...(options.body ? { "content-type": "application/json" } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new PartnerError("network");
  }
  if (response.status === 204) return undefined as T;
  const payload = (await response.json().catch(() => ({}))) as { error?: string } & T;
  if (response.ok) return payload;
  switch (payload.error) {
    case "invalid_invite":
      throw new PartnerError("invalidInvite");
    case "already_joined":
      throw new PartnerError("alreadyJoined");
    case "own_share":
      throw new PartnerError("ownInvite");
    case "not_found":
      throw new PartnerError("gone");
    case "unauthorized":
      throw new PartnerError("unauthorized");
    case "rate_limited":
      throw new PartnerError("rateLimited");
    default:
      throw new PartnerError("unknown");
  }
}

/** Anonim cihaz kaydı; ilk kullanımda bir kez oluşturulur. */
async function device(): Promise<DeviceCredentials> {
  const saved = await readJson<DeviceCredentials>(KEYS.device);
  if (saved) return saved;
  const created = await request<DeviceCredentials>("POST", "/v1/devices");
  await writeJson(KEYS.device, created);
  return created;
}

/** Sunucu cihazı tanımıyorsa (silinmiş) yerel kaydı sıfırlayıp bir kez yeniden dener. */
async function authed<T>(run: (token: string) => Promise<T>): Promise<T> {
  const { token } = await device();
  try {
    return await run(token);
  } catch (error) {
    if (error instanceof PartnerError && error.code === "unauthorized") {
      // Kayıt sunucuda yok (silinmiş). Yenisini aç.
      await writeJson(KEYS.device, null);
      return run((await device()).token);
    }
    throw error;
  }
}

// ── Sahip (paylaşan) ────────────────────────────────────────────────────────

/** Yeni davet oluşturur; varsa eski bağlantı sunucuda silinir. Davet kodunu döner. */
export async function createInvite(): Promise<string> {
  const key = getRandomBytes(KEY_BYTES);
  const share = await authed((token) =>
    request<{ id: string }>("POST", "/v1/shares", { token, body: { joinVerifier: toBase64Url(joinVerifier(key)) } }),
  );
  await writeJson(KEYS.owner, { shareId: share.id, key: toBase64Url(key) } satisfies ShareSecret);
  return encodeInvite({ shareId: share.id, key });
}

export async function ownerInviteCode(): Promise<string | null> {
  const owner = await loadOwnerShare();
  return owner ? encodeInvite({ shareId: owner.shareId, key: fromBase64Url(owner.key) }) : null;
}

/** Partner bağlandı mı? (Sahip ekranındaki durum.) */
export async function ownerStatus(): Promise<{ connected: boolean } | null> {
  const owner = await loadOwnerShare();
  if (!owner) return null;
  const { shares } = await authed((token) =>
    request<{ shares: { id: string; connected: boolean }[] }>("GET", "/v1/shares", { token }),
  );
  const share = shares.find((item) => item.id === owner.shareId);
  if (!share) {
    // Partner bağlantıyı kopardı ya da sunucuda silindi.
    await writeJson(KEYS.owner, null);
    return null;
  }
  return { connected: share.connected };
}

export async function uploadSnapshot(snapshot: PartnerSnapshot): Promise<void> {
  const owner = await loadOwnerShare();
  if (!owner) return;
  const sealed = sealSnapshot(JSON.stringify(snapshot), fromBase64Url(owner.key), owner.shareId, getRandomBytes(NONCE_BYTES));
  await authed((token) => request<void>("PUT", `/v1/shares/${owner.shareId}/snapshot`, { token, body: sealed }));
}

// ── Partner (izleyen) ───────────────────────────────────────────────────────

export async function joinInvite(text: string): Promise<void> {
  const invite = decodeInvite(text);
  if (!invite) throw new PartnerError("invalidInvite");
  await authed((token) =>
    request<void>("POST", `/v1/shares/${invite.shareId}/join`, {
      token,
      body: { proof: toBase64Url(joinProof(invite.key)) },
    }),
  );
  await writeJson(KEYS.partner, { shareId: invite.shareId, key: toBase64Url(invite.key) } satisfies ShareSecret);
}

export interface PartnerView {
  snapshot: PartnerSnapshot | null;
  /** Şifre çözüldü ama biçim tanınmadı (daha yeni bir sürümden gelmiş). */
  unreadable: boolean;
  updatedAt: string | null;
}

export async function fetchPartnerView(): Promise<PartnerView | null> {
  const partner = await loadPartnerShare();
  if (!partner) return null;
  try {
    const { snapshot } = await authed((token) =>
      request<{ snapshot: { nonce: string; ciphertext: string; updatedAt: string } | null }>(
        "GET",
        `/v1/shares/${partner.shareId}/snapshot`,
        { token },
      ),
    );
    if (!snapshot) return { snapshot: null, unreadable: false, updatedAt: null };
    let parsed: PartnerSnapshot | null = null;
    try {
      parsed = parseSnapshot(openSnapshot(snapshot, fromBase64Url(partner.key), partner.shareId));
    } catch {
      parsed = null;
    }
    return { snapshot: parsed, unreadable: parsed === null, updatedAt: snapshot.updatedAt };
  } catch (error) {
    if (error instanceof PartnerError && error.code === "gone") {
      // Sahip bağlantıyı kopardı.
      await writeJson(KEYS.partner, null);
      return null;
    }
    throw error;
  }
}

// ── Bağlantıyı koparma ve silme ────────────────────────────────────────────

async function deleteShareQuietly(secret: ShareSecret | null): Promise<void> {
  if (!secret) return;
  try {
    await authed((token) => request<void>("DELETE", `/v1/shares/${secret.shareId}`, { token }));
  } catch (error) {
    if (!(error instanceof PartnerError && error.code === "gone")) throw error;
  }
}

export async function stopSharing(): Promise<void> {
  await deleteShareQuietly(await loadOwnerShare());
  await writeJson(KEYS.owner, null);
}

export async function leavePartner(): Promise<void> {
  await deleteShareQuietly(await loadPartnerShare());
  await writeJson(KEYS.partner, null);
}

/** Sunucudaki her şeyi siler (cihaz, paylaşımlar, şifreli özetler) ve yerel anahtarları unutur. */
export async function deleteServerData(): Promise<void> {
  const saved = await readJson<DeviceCredentials>(KEYS.device);
  if (saved) {
    try {
      await request<void>("DELETE", "/v1/devices/me", { token: saved.token });
    } catch (error) {
      if (!(error instanceof PartnerError && (error.code === "gone" || error.code === "unauthorized"))) throw error;
    }
  }
  await Promise.all([writeJson(KEYS.device, null), writeJson(KEYS.owner, null), writeJson(KEYS.partner, null)]);
}
