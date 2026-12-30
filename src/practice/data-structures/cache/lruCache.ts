/**
 * Build a cache that holds at most `capacity` entries. When a new key would
 * exceed that limit, evict the least recently used key.
 *
 * - `put(key, value)` stores or replaces a value and marks the key as most
 *   recently used. Updating an existing key uses no extra slot.
 * - `get(key)` returns the stored value and refreshes that key's recency,
 *   even for `undefined` or other falsy values. A missing key returns
 *   `undefined` and leaves the order unchanged.
 * - Use Map key equality (SameValueZero). Objects match by identity and
 *   `NaN` matches itself.
 *
 * @throws RangeError if the constructor's capacity is not a positive integer.
 *
 * @example
 * ```ts
 * const cache = new LRUCache<string, number>(2)
 * cache.put('a', 1)
 * cache.put('b', 2)
 * cache.get('a')    // 1, making 'b' the oldest entry
 * cache.put('c', 3) // Evict 'b'
 * cache.get('b')    // undefined
 * cache.put('a', 4) // Refresh 'a' without evicting 'c'
 * cache.get('c')    // 3
 * cache.get('a')    // 4
 * ```
 *
 * @remarks
 * Use a Map. Aim for O(1) average time per operation and O(capacity) space.
 */
export class LRUCache<K, V> {
  constructor(capacity: number) { throw new Error('TODO: validate and store capacity') }
  get(key: K): V | undefined { throw new Error('TODO: implement get') }
  put(key: K, value: V): void { throw new Error('TODO: implement put') }
}

// Check your work with `node src/practice/check.mjs practice data-structures/cache/lruCache`.
