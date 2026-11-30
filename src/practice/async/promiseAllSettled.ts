// See README.md for the full contract, edge cases and focused check command.
export type SettledResult<T> =
  | { status: 'fulfilled'; value: T }
  | { status: 'rejected'; reason: unknown }

export function promiseAllSettled<T>(
  promises: readonly (T | PromiseLike<T>)[],
): Promise<SettledResult<T>[]> {
  throw new Error('TODO: implement promiseAllSettled')
}

export function promiseAllSettledPromiseAll<T>(
  promises: readonly (T | PromiseLike<T>)[],
): Promise<SettledResult<T>[]> {
  throw new Error('TODO: implement companion exercise')
}
