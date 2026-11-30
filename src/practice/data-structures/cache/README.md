# Cache Practice

These are two independent cache policies: capacity-based recency and time-based
expiration. Keep the value API generic; missing values and stored undefined may
have the same get result. Do not confuse value truthiness with entry existence.
JavaScript Map supplies key identity/SameValueZero semantics, including object
identity and NaN keys.

| Order | Starter | API | Policy |
| --- | --- | --- | --- |
| 1 | [lruCache.ts](lruCache.ts) | LRUCache<K,V>: get, put | Evict least recently used when full |
| 2 | [ttlCache.ts](ttlCache.ts) | TTLCache<K,V>: set, get, has, delete, clear | Expire each entry after its TTL |

    node src/practice/check.mjs practice data-structures/cache/lruCache
    node src/practice/check.mjs reference data-structures/cache/ttlCache

## LRU Cache

The constructor requires a positive integer capacity. Throw RangeError for
zero, negatives, fractions, NaN or Infinity.

- put(key,value) stores a new value or replaces an existing one. Either action
  makes the key most recently used.
- get(key) returns its value and makes an existing key most recently used.
  A missing get returns undefined and does not affect other keys.
- If insertion exceeds capacity, evict the least recently used key.
- Updating an existing key does not consume another slot.
- Falsy and undefined values are valid and must still refresh recency.

~~~ts
const cache = new LRUCache<string, number>(2)
cache.put('a', 1)
cache.put('b', 2)
cache.get('a') // 1; now b is oldest
cache.put('c', 3)
cache.get('b') // undefined, evicted
cache.put('a', 10) // update and refresh
cache.get('a') // 10
~~~

A Map iteration runs oldest insertion first. Deleting and reinserting a key
moves it to the end; simply updating it with set does not. Check existence with
has so a stored undefined is not confused with a miss. Target typical average
O(1) get/put with Map and O(capacity) storage; exact engine guarantees and
latency differ from a manual hash-map-plus-linked-list implementation.

## TTL Cache

Constructor: new TTLCache<K,V>(ttlMs, now = Date.now). ttlMs must be finite and
nonnegative; otherwise throw RangeError. Zero TTL expires immediately.
now is a millisecond clock function. Tests inject a deterministic nondecreasing
clock; no sleeps or timer-based cleanup are needed.

- set(key,value) stores/replaces a value with expiresAt = now() + ttlMs.
  Replacing a key restarts its TTL.
- An entry is expired when now() >= expiresAt, including the exact boundary.
- get returns a live value or undefined. has reports whether a LIVE entry exists.
  Neither operation extends expiration.
- get/has lazily remove the expired key they inspect.
- delete follows Map.delete: true when a stored record was removed, even if
  expired but not yet lazily removed; otherwise false.
- clear removes all records. set/delete/clear return the types in the starter.
- Stored undefined is valid: has can be true while get returns undefined.

~~~ts
let clock = 0
const cache = new TTLCache<string, number>(1000, () => clock)
cache.set('a', 123)
clock = 999
cache.get('a') // 123
clock = 1000
cache.get('a') // undefined; exact boundary expires and removes the record
cache.has('a') // false
~~~

Target typical average O(1) key operations with Map. clear removes all stored
entries; do not depend on a particular engine's clear complexity. Storage is
O(stored entries), including expired entries that have not been inspected.
Lazy expiration does not cap memory or sweep every expired record. A periodic
sweeper and capacity policy are outside this exercise.

Test TTL zero, boundary expiration, resetting an existing key, repeated reads
that do not refresh TTL, stored undefined, delete and clear. The injectable clock
makes those cases immediate and repeatable.
