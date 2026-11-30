// See README.md for the full contract, edge cases and focused check command.
export type Task<T> = () => T | PromiseLike<T>
export type SettledResult<T> =
  | { status: 'fulfilled'; value: T }
  | { status: 'rejected'; reason: unknown }

export function limitConcurrency<T>(tasks: readonly Task<T>[], limit: number): Promise<T[]> {
  throw new Error('TODO: implement limitConcurrency')
}

export function limitConcurrencySettled<T>(
  tasks: readonly Task<T>[],
  limit: number,
): Promise<SettledResult<T>[]> {
  throw new Error('TODO: implement companion exercise')
}
