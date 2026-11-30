// Map-based bounded cache. get/put refresh recency; missing get does not.
// Constructor accepts a positive integer capacity, otherwise throws RangeError.
export class LRUCache<K, V> {
  constructor(capacity: number) { throw new Error('TODO: validate and store capacity') }
  get(key: K): V | undefined { throw new Error('TODO: implement get') }
  put(key: K, value: V): void { throw new Error('TODO: implement put') }
}
