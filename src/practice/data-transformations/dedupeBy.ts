// See README.md for the full contract, edge cases and focused check command.
export function dedupeBy<T, K extends PropertyKey>(
  items: readonly T[],
  getKey: (item: T) => K,
): T[] {
  throw new Error('TODO: implement dedupeBy')
}
