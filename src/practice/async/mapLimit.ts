// See README.md for the full contract, edge cases and focused check command.
export function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  mapper: (item: T, index: number) => R | PromiseLike<R>,
): Promise<R[]> {
  throw new Error('TODO: implement mapLimit')
}
