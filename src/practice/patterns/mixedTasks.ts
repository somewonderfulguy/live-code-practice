// Thirteen collection drills. Read README.md and implement one export at a time.
export function dedupe<T>(_items: readonly T[]): T[] {
  throw new Error('TODO: implement dedupe')
}
export function countOccurrences(_items: readonly string[]): Record<string, number> {
  throw new Error('TODO: implement countOccurrences')
}
export function groupByForOf<T extends { type: string }>(_items: readonly T[]): Record<string, T[]> {
  throw new Error('TODO: implement groupByForOf')
}
export function groupByReduce<T extends { type: string }>(_items: readonly T[]): Record<string, T[]> {
  throw new Error('TODO: implement groupByReduce')
}
export function chunk<T>(_items: readonly T[], _size: number): T[][] {
  throw new Error('TODO: implement chunk')
}
export function intersection<T>(_left: readonly T[], _right: readonly T[]): T[] {
  throw new Error('TODO: implement intersection')
}
export function flattenOneLevel<T>(_items: readonly (T | readonly T[])[]): T[] {
  throw new Error('TODO: implement flattenOneLevel')
}
export function keyBy<Key extends PropertyKey, Item extends Record<Key, string | number>>(
  _items: readonly Item[], _key: Key,
): Record<string, Item> {
  throw new Error('TODO: implement keyBy')
}
export function invert(_input: Readonly<Record<string, string>>): Record<string, string> {
  throw new Error('TODO: implement invert')
}
export function difference<T>(_left: readonly T[], _right: readonly T[]): T[] {
  throw new Error('TODO: implement difference')
}
export function toggleInArray<T>(_items: readonly T[], _target: T): T[] {
  throw new Error('TODO: implement toggleInArray')
}
export function partition<T>(
  _items: readonly T[], _predicate: (item: T, index: number) => boolean,
): [T[], T[]] {
  throw new Error('TODO: implement partition')
}
export function indexBy<Key extends PropertyKey, Item extends Record<Key, string | number>>(
  _items: readonly Item[], _key: Key,
): Record<string, number> {
  throw new Error('TODO: implement indexBy')
}
export function groupByToMap<Item, Key extends keyof Item>(
  _items: readonly Item[], _key: Key,
): Map<Item[Key], Item[]> {
  throw new Error('TODO: implement groupByToMap')
}
