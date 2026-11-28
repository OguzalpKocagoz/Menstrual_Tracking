import { createServer } from "node:http";
import { createHandler, createRateLimiter } from "./app.js";
import { createPgStore } from "./pg-store.js";

/**
 * Sunucu girişi. Ayarlar ortam değişkenlerinden (/etc/dongum/api.env, systemd
 * EnvironmentFile ile). Yalnızca 127.0.0.1'i dinler; dışarıya nginx açar.
 */
const { DATABASE_URL, PORT = "3000" } = process.env;
if (!DATABASE_URL) {
  console.error("DATABASE_URL tanımlı değil.");
  process.exit(1);
}

const store = await createPgStore(DATABASE_URL);
const handler = createHandler({
  store,
  // IP başına: saatte 20 yeni cihaz, dakikada 120 istek.
  allowRegister: createRateLimiter({ limit: 20, windowMs: 60 * 60 * 1000 }),
  allowRequest: createRateLimiter({ limit: 120, windowMs: 60 * 1000 }),
});

const server = createServer(handler);
server.headersTimeout = 10_000;
server.requestTimeout = 15_000;
server.listen(Number(PORT), "127.0.0.1", () => {
  console.log(`dongum-api 127.0.0.1:${PORT} üzerinde çalışıyor`);
});

const shutdown = () => {
  server.close(() => store.pool.end().then(() => process.exit(0)));
};
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
