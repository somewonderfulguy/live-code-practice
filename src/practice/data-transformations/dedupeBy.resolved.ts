// See README.md for the full contract, edge cases and focused check command.
export function dedupeBy<T, K extends PropertyKey>(
  items: readonly T[],
  getKey: (item: T) => K,
): T[] {
  const seen = new Set<K>()
  return items.filter((item) => {
    const key = getKey(item)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}
