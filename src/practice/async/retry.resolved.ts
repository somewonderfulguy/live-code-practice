// See README.md for the full contract, edge cases and focused check command.
export type RetryOptions = { retries: number; delayMs?: number }

export async function retry<T>(fn: () => T | PromiseLike<T>, options: RetryOptions): Promise<T> {
  const { retries, delayMs = 0 } = options
  if (!Number.isSafeInteger(retries) || retries < 0) throw new RangeError('Invalid retries')
  if (!Number.isFinite(delayMs) || delayMs < 0 || delayMs > 2_147_483_647) {
    throw new RangeError('Invalid delayMs')
  }
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await fn()
    } catch (reason) {
      if (attempt === retries) throw reason
      if (delayMs > 0) await new Promise<void>((resolve) => setTimeout(resolve, delayMs))
    }
  }
}
