/**
 * Give a promise-like operation a time limit. Return a promise that settles
 * with whichever outcome arrives first.
 *
 * - If the input fulfills or rejects first, clear the timer and pass through
 *   the exact value or rejection reason.
 * - If the timer fires first, reject with `new Error('Timeout')`. The original
 *   operation keeps running. Handle any late rejection so it never becomes
 *   an unhandled rejection.
 * - Schedule a timer even for zero milliseconds. An already settled promise
 *   can still win. Fractional delays follow the host's timer behavior.
 * - Accept finite delays from 0 through 2_147_483_647 ms. For any other
 *   delay return a promise rejected with `RangeError` without starting a timer.
 *
 * @example
 * ```ts
 * await withTimeout(Promise.resolve('ready'), 0) // 'ready'
 * const pending = new Promise<string>(() => {})
 * await withTimeout(pending, 25).catch(error => error.message) // 'Timeout'
 * await withTimeout(Promise.reject('offline'), 100).catch(reason => reason)
 * // 'offline'
 * ```
 *
 * @remarks
 * Aim for O(1) work and storage outside the operation itself.
 */
export function withTimeout<T>(promise: PromiseLike<T>, timeoutMs: number): Promise<T> {
  throw new Error('TODO: implement withTimeout')
}

// Check your work with `node src/practice/check.mjs practice async/withTimeout`.
