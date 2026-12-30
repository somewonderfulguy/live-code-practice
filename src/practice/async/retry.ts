export type RetryOptions = { retries: number; delayMs?: number }

/**
 * Call `fn` immediately and retry failures up to `retries` more times.
 * With `retries: 0` the function still gets one attempt.
 *
 * - Call `fn` afresh for each attempt. Wait for it to finish before starting
 *   another. Accept plain values and promise-like results.
 * - Return the first success. Treat a synchronous throw like a rejection.
 *   If every call fails, reject with the exact reason from the last call.
 * - Wait `delayMs` only between a failure and the next attempt. An omitted
 *   or zero delay adds no timer.
 * - Require a nonnegative safe integer for `retries` and a finite delay from
 *   0 through 2_147_483_647 ms. Invalid options reject the promise with
 *   `RangeError` before any call to `fn`.
 *
 * @example
 * ```ts
 * let calls = 0
 * const result = await retry(() => {
 *   calls += 1
 *   if (calls === 1) throw new Error('offline')
 *   if (calls === 2) return Promise.reject('busy')
 *   return 'ready'
 * }, { retries: 2, delayMs: 25 })
 *
 * // Two waits of 25 ms, one after each failure.
 * result // 'ready'
 * calls  // 3
 * ```
 *
 * @remarks
 * Aim for O(a) work and O(1) extra space for a attempts, excluding `fn`.
 */
export async function retry<T>(fn: () => T | PromiseLike<T>, options: RetryOptions): Promise<T> {
  throw new Error('TODO: implement retry')
}

// Check your work with `node src/practice/check.mjs practice async/retry`.
