// See README.md for the full contract, edge cases and focused check command.
export type Normalized<T> = { entities: Record<number, T>; byId: number[] }

export function normalize<T extends { id: number }>(items: readonly T[]): Normalized<T> {
  const entities: Record<number, T> = {}
  const byId: number[] = []
  for (const item of items) {
    if (!Object.hasOwn(entities, item.id)) byId.push(item.id)
    entities[item.id] = item
  }
  return { entities, byId }
}

export function normalizeTwo<T extends { id: number }>(items: readonly T[]): Normalized<T> {
  return items.reduce<Normalized<T>>((result, item) => {
    if (!Object.hasOwn(result.entities, item.id)) result.byId.push(item.id)
    result.entities[item.id] = item
    return result
  }, { entities: {}, byId: [] })
}
