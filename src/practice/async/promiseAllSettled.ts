export type SettledResult<T> =
  | { status: 'fulfilled'; value: T }
  | { status: 'rejected'; reason: unknown }

/**
 * Wait for every input to settle and fulfill with one outcome per input.
 * Track completion yourself. Neither version may use `Promise.allSettled`.
 *
 * - Accept immediate values and promise-like objects. Observe all inputs
 *   right away, even while the first one is pending.
 * - Preserve input order regardless of completion order. Leave the array
 *   untouched. Empty input fulfills with `[]`.
 * - Record each rejection with its original reason, even if it is a string
 *   or another non-Error value. A failed input never rejects the whole call.
 *
 * @example
 * ```ts
 * const slow = new Promise<number>(resolve => setTimeout(() => resolve(1), 20))
 * await promiseAllSettled([slow, Promise.reject('busy'), 3])
 * // [
 * //   { status: 'fulfilled', value: 1 },
 * //   { status: 'rejected', reason: 'busy' },
 * //   { status: 'fulfilled', value: 3 },
 * // ]
 * ```
 *
 * @remarks
 * Both versions should use O(n) handlers and result space. The slowest
 * input determines when the result is ready.
 */
export function promiseAllSettled<T>(
  promises: readonly (T | PromiseLike<T>)[],
): Promise<SettledResult<T>[]> {
  throw new Error('TODO: implement promiseAllSettled')
}

/**
 * Implement the same behavior using `Promise.all`. Each input should yield
 * a fulfilled promise containing the corresponding tagged outcome, including
 * when the original input rejects.
 *
 * @example
 * ```ts
 * await promiseAllSettledPromiseAll([Promise.reject('offline'), 0])
 * // [{ status: 'rejected', reason: 'offline' }, { status: 'fulfilled', value: 0 }]
 * ```
 */
export function promiseAllSettledPromiseAll<T>(
  promises: readonly (T | PromiseLike<T>)[],
): Promise<SettledResult<T>[]> {
  throw new Error('TODO: implement companion exercise')
}

// Check both functions with `node src/practice/check.mjs practice async/promiseAllSettled`.
