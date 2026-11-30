// See README.md for the full contract, edge cases and focused check command.
export type Normalized<T> = { entities: Record<number, T>; byId: number[] }

export function normalize<T extends { id: number }>(items: readonly T[]): Normalized<T> {
  throw new Error('TODO: implement normalize')
}

export function normalizeTwo<T extends { id: number }>(items: readonly T[]): Normalized<T> {
  throw new Error('TODO: implement companion exercise')
}
