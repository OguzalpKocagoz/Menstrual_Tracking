import pg from "pg";

/**
 * PostgreSQL deposu. Arayüzü `memory-store.js` ile aynı.
 *
 * Saklananlar bilerek az: cihaz kimliği, erişim anahtarının özeti, paylaşım
 * ilişkisi ve şifreli özet. Ad, e-posta, telefon, konum ya da okunabilir
 * sağlık verisi YOK. Cihaz silinince bağlı paylaşımlar da silinir (CASCADE).
 */

const MIGRATIONS = [
  `CREATE TABLE IF NOT EXISTS devices (
     id UUID PRIMARY KEY,
     token_hash BYTEA NOT NULL UNIQUE,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
     last_seen_at TIMESTAMPTZ NOT NULL DEFAULT now()
   );
   CREATE TABLE IF NOT EXISTS shares (
     id UUID PRIMARY KEY,
     owner_id UUID NOT NULL UNIQUE REFERENCES devices(id) ON DELETE CASCADE,
     partner_id UUID REFERENCES devices(id) ON DELETE CASCADE,
     join_verifier BYTEA NOT NULL,
     nonce BYTEA,
     ciphertext BYTEA,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
     updated_at TIMESTAMPTZ
   );
   CREATE INDEX IF NOT EXISTS shares_partner_idx ON shares(partner_id);`,
];

function toShare(row) {
  if (!row) return null;
  return {
    id: row.id,
    ownerId: row.owner_id,
    partnerId: row.partner_id,
    joinVerifier: row.join_verifier,
    nonce: row.nonce,
    ciphertext: row.ciphertext,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at ? row.updated_at.toISOString() : null,
  };
}

export async function createPgStore(connectionString) {
  const pool = new pg.Pool({ connectionString, max: 10 });

  // Şema sürümleri: yeni değişiklik listenin SONUNA eklenir.
  await pool.query("CREATE TABLE IF NOT EXISTS schema_version (version INT NOT NULL)");
  const { rows } = await pool.query("SELECT version FROM schema_version LIMIT 1");
  let version = rows[0]?.version ?? 0;
  if (rows.length === 0) await pool.query("INSERT INTO schema_version (version) VALUES (0)");
  for (; version < MIGRATIONS.length; version++) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(MIGRATIONS[version]);
      await client.query("UPDATE schema_version SET version = $1", [version + 1]);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  return {
    pool,
    async createDevice({ id, tokenHash }) {
      await pool.query("INSERT INTO devices (id, token_hash) VALUES ($1, $2)", [id, tokenHash]);
      return { id };
    },
    async findDeviceByTokenHash(tokenHash) {
      const result = await pool.query("SELECT id FROM devices WHERE token_hash = $1", [tokenHash]);
      return result.rows[0] ?? null;
    },
    async touchDevice(id) {
      // Günde bir kez yeterli; her istekte yazmak gereksiz yük.
      await pool.query(
        "UPDATE devices SET last_seen_at = now() WHERE id = $1 AND last_seen_at < now() - interval '1 day'",
        [id],
      );
    },
    async deleteDevice(id) {
      await pool.query("DELETE FROM devices WHERE id = $1", [id]);
    },
    async createShare({ id, ownerId, joinVerifier }) {
      const result = await pool.query(
        "INSERT INTO shares (id, owner_id, join_verifier) VALUES ($1, $2, $3) RETURNING *",
        [id, ownerId, joinVerifier],
      );
      return toShare(result.rows[0]);
    },
    async getShare(id) {
      const result = await pool.query("SELECT * FROM shares WHERE id = $1", [id]);
      return toShare(result.rows[0]);
    },
    async getShareByOwner(ownerId) {
      const result = await pool.query("SELECT * FROM shares WHERE owner_id = $1", [ownerId]);
      return toShare(result.rows[0]);
    },
    async listSharesForDevice(deviceId) {
      const result = await pool.query("SELECT * FROM shares WHERE owner_id = $1 OR partner_id = $1", [deviceId]);
      return result.rows.map(toShare);
    },
    async updateSnapshot(id, { nonce, ciphertext }) {
      await pool.query("UPDATE shares SET nonce = $2, ciphertext = $3, updated_at = now() WHERE id = $1", [
        id,
        nonce,
        ciphertext,
      ]);
    },
    async setPartner(id, partnerId) {
      const result = await pool.query("UPDATE shares SET partner_id = $2 WHERE id = $1 RETURNING *", [id, partnerId]);
      return toShare(result.rows[0]);
    },
    async deleteShare(id) {
      await pool.query("DELETE FROM shares WHERE id = $1", [id]);
    },
  };
}
