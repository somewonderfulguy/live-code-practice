export function deepEqual(left: unknown, right: unknown): boolean {
  const visited = new WeakMap<object, WeakSet<object>>()
  const compare = (a: unknown, b: unknown): boolean => {
    if (Object.is(a, b)) return true
    if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false
    if (a instanceof Date || b instanceof Date) {
      return a instanceof Date && b instanceof Date &&
        Object.getPrototypeOf(a) === Date.prototype && Object.getPrototypeOf(b) === Date.prototype &&
        Object.is(a.getTime(), b.getTime())
    }
    if (Array.isArray(a) !== Array.isArray(b)) return false
    if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false
    const prototype: unknown = Object.getPrototypeOf(a)
    if (!Array.isArray(a) && prototype !== Object.prototype && prototype !== null) return false
    if (Array.isArray(a) && Array.isArray(b) && a.length !== b.length) return false
    if (visited.get(a)?.has(b)) return true
    const partners = visited.get(a) ?? new WeakSet<object>()
    partners.add(b)
    visited.set(a, partners)
    const enumerableKeys = (object: object) => Reflect.ownKeys(object).filter(
      (key) => Object.getOwnPropertyDescriptor(object, key)?.enumerable,
    )
    const aKeys = enumerableKeys(a)
    const bKeys = enumerableKeys(b)
    if (aKeys.length !== bKeys.length) return false
    for (const key of aKeys) {
      const ad = Object.getOwnPropertyDescriptor(a, key)
      const bd = Object.getOwnPropertyDescriptor(b, key)
      if (!ad || !bd?.enumerable || !('value' in ad) || !('value' in bd)) return false
      if (!compare(ad.value, bd.value)) return false
    }
    return true
  }
  return compare(left, right)
}
