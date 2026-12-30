export type Cancelable<This, Args extends unknown[]> = ((
  this: This,
  ...args: Args
) => void) & { cancel(): void }

/**
 * Return a wrapper that runs `fn` immediately on the first call, then ignores
 * calls until a timer of `wait` milliseconds expires. The next accepted call
 * starts a fresh window. Discard suppressed calls without replaying them.
 *
 * - Preserve the accepted call's arguments and `this`. The wrapper returns void.
 * - Block further calls before invoking `fn`, including calls from inside `fn`.
 *   If it throws, propagate the error and keep the window active.
 * - The default wait of 0 still blocks synchronous calls until the timer fires.
 * - Attach `cancel()` to clear the window so the next call runs immediately.
 *   Calling it repeatedly is safe.
 *
 * @throws RangeError when creating the wrapper with a negative or non-finite wait.
 *
 * @example
 * ```ts
 * const seen: number[] = []
 * const report = throttle((x: number) => seen.push(x), 10)
 * report(1) // Runs immediately
 * report(2) // Ignored
 * await new Promise(resolve => setTimeout(resolve, 15))
 * seen      // [1]
 * report(3) // Starts a new window
 * report.cancel()
 * report(4) // Runs immediately after cancellation
 * seen      // [1, 3, 4]
 * ```
 *
 * @remarks
 * Aim for O(1) work per call excluding the callback, and O(1) retained state.
 */
export function throttle<This, Args extends unknown[]>(
  _fn: (this: This, ...args: Args) => unknown,
  _wait = 0
): Cancelable<This, Args> {
  throw new Error('TODO: implement throttle')
}

// Check your work with `node src/practice/check.mjs practice patterns/throttle`.
