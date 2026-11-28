/**
 * Bellek içi depolama — testler için. PostgreSQL deposuyla (`pg-store.js`)
 * aynı arayüz.
 *
 * @typedef {{ id: string, tokenHash: Buffer, createdAt: string, lastSeenAt: string }} Device
 * @typedef {{ id: string, ownerId: string, partnerId: string | null, joinVerifier: Buffer,
 *   nonce: Buffer | null, ciphertext: Buffer | null, createdAt: string, updatedAt: string | null }} Share
 * @typedef {ReturnType<typeof createMemoryStore>} Store
 */
export function createMemoryStore() {
  /** @type {Map<string, Device>} */
  const devices = new Map();
  /** @type {Map<string, Share>} */
  const shares = new Map();
  const now = () => new Date().toISOString();

  return {
    async createDevice({ id, tokenHash }) {
      const device = { id, tokenHash, createdAt: now(), lastSeenAt: now() };
      devices.set(id, device);
      return device;
    },
    async findDeviceByTokenHash(tokenHash) {
      for (const device of devices.values()) if (device.tokenHash.equals(tokenHash)) return device;
      return null;
    },
    async touchDevice(id) {
      const device = devices.get(id);
      if (device) device.lastSeenAt = now();
    },
    async deleteDevice(id) {
      devices.delete(id);
      for (const share of [...shares.values()]) {
        if (share.ownerId === id) shares.delete(share.id);
        else if (share.partnerId === id) shares.delete(share.id);
      }
    },
    async createShare({ id, ownerId, joinVerifier }) {
      const share = { id, ownerId, partnerId: null, joinVerifier, nonce: null, ciphertext: null, createdAt: now(), updatedAt: null };
      shares.set(id, share);
      return share;
    },
    async getShare(id) {
      return shares.get(id) ?? null;
    },
    async getShareByOwner(ownerId) {
      for (const share of shares.values()) if (share.ownerId === ownerId) return share;
      return null;
    },
    async listSharesForDevice(deviceId) {
      return [...shares.values()].filter((share) => share.ownerId === deviceId || share.partnerId === deviceId);
    },
    async updateSnapshot(id, { nonce, ciphertext }) {
      const share = shares.get(id);
      if (share) Object.assign(share, { nonce, ciphertext, updatedAt: now() });
    },
    async setPartner(id, partnerId) {
      const share = shares.get(id);
      share.partnerId = partnerId;
      return share;
    },
    async deleteShare(id) {
      shares.delete(id);
    },
  };
}
