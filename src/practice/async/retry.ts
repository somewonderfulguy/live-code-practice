// See README.md for the full contract, edge cases and focused check command.
export type RetryOptions = { retries: number; delayMs?: number }

export async function retry<T>(fn: () => T | PromiseLike<T>, options: RetryOptions): Promise<T> {
  throw new Error('TODO: implement retry')
}
