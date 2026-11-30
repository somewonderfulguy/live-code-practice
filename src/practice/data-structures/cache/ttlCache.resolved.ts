type Entry<V> = { value: V; expiresAt: number }
export class TTLCache<K, V> {
  private readonly entries = new Map<K, Entry<V>>()
  constructor(private readonly ttlMs: number, private readonly now: () => number = Date.now) {
    if (!Number.isFinite(ttlMs) || ttlMs < 0) throw new RangeError('TTL must be finite and nonnegative')
  }
  set(key: K, value: V): void {
    this.entries.set(key, { value, expiresAt: this.now() + this.ttlMs })
  }
  private liveEntry(key: K): Entry<V> | undefined {
    const entry = this.entries.get(key)
    if (entry && this.now() >= entry.expiresAt) {
      this.entries.delete(key)
      return undefined
    }
    return entry
  }
  get(key: K): V | undefined { return this.liveEntry(key)?.value }
  has(key: K): boolean { return this.liveEntry(key) !== undefined }
  // Boolean follows Map.delete: true if a stored record existed, even if expired.
  delete(key: K): boolean { return this.entries.delete(key) }
  clear(): void { this.entries.clear() }
}
