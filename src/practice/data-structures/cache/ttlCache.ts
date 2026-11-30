// Fixed TTL refreshed by set, never by get/has. Expire at now >= expiresAt.
// Nonnegative finite ttlMs; injected monotonic millisecond clock defaults to Date.now.
// See README.md for lazy cleanup, undefined values and delete semantics.
export class TTLCache<K, V> {
  constructor(ttlMs: number, now: () => number = Date.now) {
    throw new Error('TODO: validate TTL and store clock')
  }
  set(key: K, value: V): void { throw new Error('TODO: implement set') }
  get(key: K): V | undefined { throw new Error('TODO: implement get') }
  has(key: K): boolean { throw new Error('TODO: implement has') }
  delete(key: K): boolean { throw new Error('TODO: implement delete') }
  clear(): void { throw new Error('TODO: implement clear') }
}
