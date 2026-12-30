/**
 * Store values for a fixed time to live (TTL). Use the supplied millisecond
 * clock `now()`, which defaults to `Date.now`. Assume the clock moves forward
 * or stays still.
 *
 * - `set(key, value)` creates or replaces an entry with an expiration time of
 *   `now() + ttlMs`. An entry expires at that time, including the exact
 *   boundary. A TTL of zero expires immediately.
 * - `get` returns the live value or `undefined`. `has` reports whether the entry
 *   is live, even when the stored value is `undefined`. Both remove an expired
 *   entry when they encounter it. Neither extends its lifetime.
 * - `delete` returns true if it removes a stored entry, even an expired one
 *   that has yet to be inspected. Otherwise return false. `clear` removes all
 *   entries.
 * - Use Map key equality, including object identity and matching `NaN` keys.
 *
 * @throws RangeError if the constructor's TTL is negative or non-finite.
 *
 * @example
 * ```ts
 * let time = 0
 * const cache = new TTLCache<string, number>(10, () => time)
 * cache.set('a', 1)
 * cache.set('b', 2)
 * time = 9
 * cache.get('a')    // 1
 * time = 10
 * cache.get('a')    // undefined, expired and removed
 * cache.delete('a') // false
 * cache.delete('b') // true, expired but still stored
 * ```
 *
 * @remarks
 * Use lazy cleanup without timers. Aim for O(1) average time per key
 * operation and O(n) space for n stored entries, including expired ones.
 */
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

// Check your work with `node src/practice/check.mjs practice data-structures/cache/ttlCache`.
