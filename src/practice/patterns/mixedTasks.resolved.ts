// A new dictionary is safe even when a key is "__proto__" or "constructor".
function put<Value>(record: Record<string, Value>, key: string, value: Value): void {
  Object.defineProperty(record, key, { value, enumerable: true, configurable: true, writable: true })
}

export function dedupe<T>(items: readonly T[]): T[] {
  return [...new Set(items)]
}

export function countOccurrences(items: readonly string[]): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const item of items) put(counts, item, (Object.hasOwn(counts, item) ? counts[item] as number : 0) + 1)
  return counts
}

export function groupByForOf<T extends { type: string }>(items: readonly T[]): Record<string, T[]> {
  const groups: Record<string, T[]> = {}
  for (const item of items) {
    if (!Object.hasOwn(groups, item.type)) put(groups, item.type, [])
    const group = groups[item.type] as T[]
    group.push(item)
  }
  return groups
}

export function groupByReduce<T extends { type: string }>(items: readonly T[]): Record<string, T[]> {
  return items.reduce<Record<string, T[]>>((groups, item) => {
    if (!Object.hasOwn(groups, item.type)) put(groups, item.type, [])
    const group = groups[item.type] as T[]
    group.push(item)
    return groups
  }, {})
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  if (!Number.isInteger(size) || size < 1) throw new RangeError('size must be a positive integer')
  const result: T[][] = []
  for (let index = 0; index < items.length; index += size) result.push(items.slice(index, index + size))
  return result
}

export function intersection<T>(left: readonly T[], right: readonly T[]): T[] {
  const wanted = new Set(right)
  const result: T[] = []
  for (const item of left) {
    if (wanted.delete(item)) result.push(item)
  }
  return result
}

export function flattenOneLevel<T>(items: readonly (T | readonly T[])[]): T[] {
  const result: T[] = []
  for (const item of items) {
    if (Array.isArray(item)) {
      for (const child of item) result.push(child as T)
    } else {
      result.push(item as T)
    }
  }
  return result
}

export function keyBy<Key extends PropertyKey, Item extends Record<Key, string | number>>(
  items: readonly Item[], key: Key,
): Record<string, Item> {
  const result: Record<string, Item> = {}
  for (const item of items) put(result, String(item[key]), item)
  return result
}

export function invert(input: Readonly<Record<string, string>>): Record<string, string> {
  const result: Record<string, string> = {}
  for (const [key, value] of Object.entries(input)) put(result, value, key)
  return result
}

export function difference<T>(left: readonly T[], right: readonly T[]): T[] {
  const excluded = new Set(right)
  return left.filter((item) => !excluded.has(item))
}

export function toggleInArray<T>(items: readonly T[], target: T): T[] {
  const same = (value: T) => value === target || (value !== value && target !== target)
  return items.some(same) ? items.filter((item) => !same(item)) : [...items, target]
}

export function partition<T>(items: readonly T[], predicate: (item: T, index: number) => boolean): [T[], T[]] {
  const passed: T[] = []
  const failed: T[] = []
  items.forEach((item, index) => { (predicate(item, index) ? passed : failed).push(item) })
  return [passed, failed]
}

export function indexBy<Key extends PropertyKey, Item extends Record<Key, string | number>>(
  items: readonly Item[], key: Key,
): Record<string, number> {
  const result: Record<string, number> = {}
  items.forEach((item, index) => { put(result, String(item[key]), index) })
  return result
}

export function groupByToMap<Item, Key extends keyof Item>(
  items: readonly Item[], key: Key,
): Map<Item[Key], Item[]> {
  const result = new Map<Item[Key], Item[]>()
  for (const item of items) {
    const group = result.get(item[key])
    if (group) group.push(item)
    else result.set(item[key], [item])
  }
  return result
}
