import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";

/**
 * Döngüm partner API'si — HTTP katmanı ve iş kuralları.
 *
 * Tasarım ilkesi: sunucu sağlık verisini OKUYAMAZ.
 * - Hesap yok, e-posta/şifre yok: her uygulama kurulumu anonim bir "cihaz"
 *   kaydı açar ve rastgele bir erişim anahtarı (token) alır. Sunucu token'ın
 *   yalnızca SHA-256 özetini saklar.
 * - Paylaşılan döngü özeti kullanıcının telefonunda AES-GCM ile şifrelenir.
 *   Şifre anahtarı yalnızca davet bağlantısının içindedir; sunucuya hiç
 *   gönderilmez. Sunucu yalnızca anlamsız şifreli baytları saklar ve iletir.
 * - Partnerin katılabilmesi için davetteki anahtardan türetilen bir kanıt
 *   istenir (HMAC). Sunucu kanıtın da yalnızca özetini tutar; davet
 *   kimliğini ele geçiren biri anahtar olmadan bağlanamaz.
 * - Geçmiş tutulmaz: paylaşım başına yalnızca son özet vardır. Bağlantı
 *   koparıldığında ya da cihaz silindiğinde her şey kalıcı olarak silinir.
 *
 * Depolama `store` arayüzünün arkasında (bellek / PostgreSQL); kurallar
 * burada ve veritabanı olmadan test edilir.
 */

const MAX_BODY_BYTES = 64 * 1024;
/** Şifreli özetin üst sınırı. Gerçek özet ~1 KB; fazlası kötüye kullanım. */
const MAX_CIPHERTEXT_BYTES = 16 * 1024;
const NONCE_BYTES = 12;
const PROOF_BYTES = 32;

export class HttpError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

const sha256 = (buffer) => createHash("sha256").update(buffer).digest();

function decodeBase64Url(value, expectedBytes, maxBytes) {
  if (typeof value !== "string" || !/^[A-Za-z0-9_-]+$/.test(value)) throw new HttpError(400, "invalid_encoding");
  const bytes = Buffer.from(value, "base64url");
  if (expectedBytes !== undefined && bytes.length !== expectedBytes) throw new HttpError(400, "invalid_length");
  if (maxBytes !== undefined && (bytes.length === 0 || bytes.length > maxBytes)) throw new HttpError(400, "invalid_length");
  return bytes;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * Basit IP başına hız sınırı (bellekte, kayan pencere). Tek sunuculu kurulum
 * için yeterli; amaç kaba kuvvet denemelerini ve kayıt selini durdurmak.
 */
export function createRateLimiter({ limit, windowMs, now = () => Date.now() }) {
  const hits = new Map();
  return (key) => {
    const time = now();
    const recent = (hits.get(key) ?? []).filter((at) => time - at < windowMs);
    recent.push(time);
    hits.set(key, recent);
    if (hits.size > 50_000) hits.clear();
    return recent.length <= limit;
  };
}

function shareView(share, deviceId) {
  return {
    id: share.id,
    role: share.ownerId === deviceId ? "owner" : "partner",
    connected: share.partnerId !== null,
    hasSnapshot: share.ciphertext !== null,
    updatedAt: share.updatedAt,
  };
}

/**
 * @param {object} deps
 * @param {import("./memory-store.js").Store} deps.store
 * @param {(ip: string) => boolean} [deps.allowRegister] kayıt hız sınırı
 * @param {(ip: string) => boolean} [deps.allowRequest]  genel hız sınırı
 */
export function createHandler({ store, allowRegister = () => true, allowRequest = () => true }) {
  async function authenticate(request) {
    const header = request.headers.authorization ?? "";
    const match = /^Bearer ([A-Za-z0-9_-]{20,100})$/.exec(header);
    if (!match) throw new HttpError(401, "unauthorized");
    const device = await store.findDeviceByTokenHash(sha256(Buffer.from(match[1])));
    if (!device) throw new HttpError(401, "unauthorized");
    return device;
  }

  async function loadShare(id) {
    if (!UUID.test(id)) throw new HttpError(404, "not_found");
    const share = await store.getShare(id);
    if (!share) throw new HttpError(404, "not_found");
    return share;
  }

  const routes = [
    // Yeni anonim cihaz. Token yalnızca bu yanıtta bir kez görünür.
    ["POST", /^\/v1\/devices$/, { public: true }, async ({ ip }) => {
      if (!allowRegister(ip)) throw new HttpError(429, "rate_limited");
      const token = randomBytes(32).toString("base64url");
      const device = await store.createDevice({ id: randomUUID(), tokenHash: sha256(Buffer.from(token)) });
      return [201, { deviceId: device.id, token }];
    }],

    // Cihazı ve ona bağlı her şeyi kalıcı olarak siler (KVKK/GDPR silme hakkı).
    ["DELETE", /^\/v1\/devices\/me$/, {}, async ({ device }) => {
      await store.deleteDevice(device.id);
      return [204, null];
    }],

    // Cihazın sahibi olduğu ya da katıldığı paylaşımlar.
    ["GET", /^\/v1\/shares$/, {}, async ({ device }) => {
      const shares = await store.listSharesForDevice(device.id);
      return [200, { shares: shares.map((share) => shareView(share, device.id)) }];
    }],

    // Paylaşım başlat. İstemci, davetteki anahtardan türettiği katılma
    // kanıtının SHA-256 özetini gönderir. Kişi başına tek etkin paylaşım.
    ["POST", /^\/v1\/shares$/, {}, async ({ device, body }) => {
      const verifier = decodeBase64Url(body?.joinVerifier, PROOF_BYTES);
      const existing = await store.getShareByOwner(device.id);
      if (existing) await store.deleteShare(existing.id);
      const share = await store.createShare({ id: randomUUID(), ownerId: device.id, joinVerifier: verifier });
      return [201, shareView(share, device.id)];
    }],

    // Şifreli özeti yükle (yalnızca sahibi).
    ["PUT", /^\/v1\/shares\/([^/]+)\/snapshot$/, {}, async ({ device, body, params }) => {
      const share = await loadShare(params[0]);
      if (share.ownerId !== device.id) throw new HttpError(404, "not_found");
      const nonce = decodeBase64Url(body?.nonce, NONCE_BYTES);
      const ciphertext = decodeBase64Url(body?.ciphertext, undefined, MAX_CIPHERTEXT_BYTES);
      await store.updateSnapshot(share.id, { nonce, ciphertext });
      return [204, null];
    }],

    // Şifreli özeti al (sahibi ya da bağlı partner).
    ["GET", /^\/v1\/shares\/([^/]+)\/snapshot$/, {}, async ({ device, params }) => {
      const share = await loadShare(params[0]);
      if (share.ownerId !== device.id && share.partnerId !== device.id) throw new HttpError(404, "not_found");
      if (!share.ciphertext) return [200, { snapshot: null }];
      return [200, {
        snapshot: {
          nonce: share.nonce.toString("base64url"),
          ciphertext: share.ciphertext.toString("base64url"),
          updatedAt: share.updatedAt,
        },
      }];
    }],

    // Partner olarak katıl. Davetteki anahtardan türetilen kanıt gerekir.
    ["POST", /^\/v1\/shares\/([^/]+)\/join$/, {}, async ({ device, body, params }) => {
      const share = await loadShare(params[0]);
      const proof = decodeBase64Url(body?.proof, PROOF_BYTES);
      if (!timingSafeEqual(sha256(proof), share.joinVerifier)) throw new HttpError(403, "invalid_invite");
      if (share.ownerId === device.id) throw new HttpError(409, "own_share");
      if (share.partnerId !== null && share.partnerId !== device.id) throw new HttpError(409, "already_joined");
      const updated = await store.setPartner(share.id, device.id);
      return [200, shareView(updated, device.id)];
    }],

    // Bağlantıyı kopar. Kim koparırsa koparsın paylaşım ve şifreli özet
    // tamamen silinir; yeniden bağlanmak için sahibin yeni davet oluşturması
    // gerekir. Sunucuda işe yaramayan veri kalmaz.
    ["DELETE", /^\/v1\/shares\/([^/]+)$/, {}, async ({ device, params }) => {
      const share = await loadShare(params[0]);
      if (share.ownerId !== device.id && share.partnerId !== device.id) throw new HttpError(404, "not_found");
      await store.deleteShare(share.id);
      return [204, null];
    }],
  ];

  async function readBody(request) {
    if (request.method === "GET" || request.method === "DELETE") return null;
    let size = 0;
    const chunks = [];
    for await (const chunk of request) {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) throw new HttpError(413, "too_large");
      chunks.push(chunk);
    }
    if (size === 0) return null;
    try {
      return JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      throw new HttpError(400, "invalid_json");
    }
  }

  return async function handle(request, response) {
    const send = (status, payload) => {
      response.writeHead(status, {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      });
      response.end(payload === null ? undefined : JSON.stringify(payload));
    };

    try {
      // nginx arkasında: gerçek istemci IP'si X-Real-IP başlığında.
      const ip = String(request.headers["x-real-ip"] ?? request.socket.remoteAddress ?? "unknown");
      if (!allowRequest(ip)) throw new HttpError(429, "rate_limited");

      const path = new URL(request.url ?? "/", "http://localhost").pathname;
      if (request.method === "GET" && path === "/v1/health") return send(200, { ok: true });

      for (const [method, pattern, options, run] of routes) {
        const match = pattern.exec(path);
        if (!match || request.method !== method) continue;
        const body = await readBody(request);
        const device = options.public ? null : await authenticate(request);
        if (device) await store.touchDevice(device.id);
        const [status, payload] = await run({ ip, body, device, params: match.slice(1) });
        return send(status, payload);
      }
      throw new HttpError(404, "not_found");
    } catch (error) {
      if (error instanceof HttpError) return send(error.status, { error: error.code });
      // Beklenmeyen hata: ayrıntı günlüğe, istemciye genel mesaj.
      console.error(error);
      return send(500, { error: "internal" });
    }
  };
}
