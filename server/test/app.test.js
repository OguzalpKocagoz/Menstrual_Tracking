import assert from "node:assert/strict";
import { createHash, createHmac, randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { after, before, describe, it } from "node:test";
import { createHandler, createRateLimiter } from "../src/app.js";
import { createMemoryStore } from "../src/memory-store.js";

let base;
let server;

before(async () => {
  server = createServer(createHandler({ store: createMemoryStore() }));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

async function call(method, path, { token, body } = {}) {
  const response = await fetch(base + path, {
    method,
    headers: {
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(body ? { "content-type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await response.text();
  return { status: response.status, json: text ? JSON.parse(text) : null };
}

const device = async () => (await call("POST", "/v1/devices")).json;

/** İstemcinin yaptığını taklit eder: davet anahtarından kanıt ve doğrulayıcı. */
function invite() {
  const key = randomBytes(32);
  const proof = createHmac("sha256", key).update("dongum-join-v1").digest();
  const verifier = createHash("sha256").update(proof).digest();
  return { proof: proof.toString("base64url"), verifier: verifier.toString("base64url") };
}

describe("cihaz", () => {
  it("kayıt token döner; token olmadan erişilemez", async () => {
    const { deviceId, token } = await device();
    assert.match(deviceId, /^[0-9a-f-]{36}$/);
    assert.ok(token.length >= 40);
    assert.equal((await call("GET", "/v1/shares")).status, 401);
    assert.equal((await call("GET", "/v1/shares", { token: "x".repeat(43) })).status, 401);
    assert.equal((await call("GET", "/v1/shares", { token })).status, 200);
  });

  it("cihaz silinince token geçersiz olur ve paylaşımları silinir", async () => {
    const owner = await device();
    const partner = await device();
    const inv = invite();
    const share = (await call("POST", "/v1/shares", { token: owner.token, body: { joinVerifier: inv.verifier } })).json;
    await call("POST", `/v1/shares/${share.id}/join`, { token: partner.token, body: { proof: inv.proof } });
    assert.equal((await call("DELETE", "/v1/devices/me", { token: owner.token })).status, 204);
    assert.equal((await call("GET", "/v1/shares", { token: owner.token })).status, 401);
    assert.deepEqual((await call("GET", "/v1/shares", { token: partner.token })).json.shares, []);
  });
});

describe("paylaşım", () => {
  it("davetle katılma, şifreli özet yükleme ve okuma", async () => {
    const owner = await device();
    const partner = await device();
    const inv = invite();
    const created = await call("POST", "/v1/shares", { token: owner.token, body: { joinVerifier: inv.verifier } });
    assert.equal(created.status, 201);
    const id = created.json.id;

    const snapshot = { nonce: randomBytes(12).toString("base64url"), ciphertext: randomBytes(200).toString("base64url") };
    assert.equal((await call("PUT", `/v1/shares/${id}/snapshot`, { token: owner.token, body: snapshot })).status, 204);

    // Katılmadan okunamaz.
    assert.equal((await call("GET", `/v1/shares/${id}/snapshot`, { token: partner.token })).status, 404);

    const joined = await call("POST", `/v1/shares/${id}/join`, { token: partner.token, body: { proof: inv.proof } });
    assert.equal(joined.status, 200);
    assert.equal(joined.json.role, "partner");
    assert.equal(joined.json.connected, true);

    const read = await call("GET", `/v1/shares/${id}/snapshot`, { token: partner.token });
    assert.equal(read.json.snapshot.ciphertext, snapshot.ciphertext);
    assert.equal(read.json.snapshot.nonce, snapshot.nonce);

    // Partner özeti değiştiremez.
    assert.equal((await call("PUT", `/v1/shares/${id}/snapshot`, { token: partner.token, body: snapshot })).status, 404);
  });

  it("yanlış kanıtla, kendi davetine ya da dolu davete katılınamaz", async () => {
    const owner = await device();
    const inv = invite();
    const id = (await call("POST", "/v1/shares", { token: owner.token, body: { joinVerifier: inv.verifier } })).json.id;
    const stranger = await device();
    const wrong = invite();
    assert.equal((await call("POST", `/v1/shares/${id}/join`, { token: stranger.token, body: { proof: wrong.proof } })).status, 403);
    assert.equal((await call("POST", `/v1/shares/${id}/join`, { token: owner.token, body: { proof: inv.proof } })).status, 409);
    const partner = await device();
    assert.equal((await call("POST", `/v1/shares/${id}/join`, { token: partner.token, body: { proof: inv.proof } })).status, 200);
    assert.equal((await call("POST", `/v1/shares/${id}/join`, { token: stranger.token, body: { proof: inv.proof } })).status, 409);
  });

  it("yeni davet eskisini siler; koparılan bağlantı tamamen gider", async () => {
    const owner = await device();
    const first = (await call("POST", "/v1/shares", { token: owner.token, body: { joinVerifier: invite().verifier } })).json;
    const second = (await call("POST", "/v1/shares", { token: owner.token, body: { joinVerifier: invite().verifier } })).json;
    assert.notEqual(first.id, second.id);
    assert.equal((await call("GET", "/v1/shares", { token: owner.token })).json.shares.length, 1);
    assert.equal((await call("DELETE", `/v1/shares/${second.id}`, { token: owner.token })).status, 204);
    assert.deepEqual((await call("GET", "/v1/shares", { token: owner.token })).json.shares, []);
  });

  it("geçersiz girdileri reddeder", async () => {
    const owner = await device();
    assert.equal((await call("POST", "/v1/shares", { token: owner.token, body: { joinVerifier: "kısa" } })).status, 400);
    const id = (await call("POST", "/v1/shares", { token: owner.token, body: { joinVerifier: invite().verifier } })).json.id;
    const huge = { nonce: randomBytes(12).toString("base64url"), ciphertext: randomBytes(20_000).toString("base64url") };
    assert.equal((await call("PUT", `/v1/shares/${id}/snapshot`, { token: owner.token, body: huge })).status, 400);
    assert.equal((await call("GET", "/v1/shares/../../etc/snapshot", { token: owner.token })).status, 404);
    assert.equal((await call("GET", "/v1/shares/not-a-uuid/snapshot", { token: owner.token })).status, 404);
  });
});

describe("hız sınırı", () => {
  it("pencere içinde sınırı aşınca reddeder, pencere geçince açar", () => {
    let time = 0;
    const allow = createRateLimiter({ limit: 2, windowMs: 1000, now: () => time });
    assert.equal(allow("ip"), true);
    assert.equal(allow("ip"), true);
    assert.equal(allow("ip"), false);
    assert.equal(allow("baska-ip"), true);
    time = 1500;
    assert.equal(allow("ip"), true);
  });
});
