type Callback<Result> = (error: unknown, result: Result) => void

/**
 * Wrap a function that expects a final `done(error, result)` callback so
 * callers can await its result. Creating the wrapper must leave `fn` idle.
 *
 * - Each wrapper call returns a fresh promise. Call `fn` once with the
 *   caller's `this`, the arguments in their original order, then the callback.
 * - A truthy callback error rejects with that exact reason. Otherwise resolve
 *   with the single result, including `0`, `false` or `undefined`.
 * - The callback can run immediately or later. A synchronous throw rejects
 *   the promise. Only the first settlement counts.
 * - Preserve the inferred argument tuple, receiver type and result type.
 *   TypeScript should flag a wrong argument or missing required receiver.
 *
 * @example
 * ```ts
 * function format(this: { prefix: string }, id: number, done: Callback<string>) {
 *   done(null, this.prefix + id)
 * }
 *
 * const api = { prefix: 'item-', format: promisify(format) }
 * const label: string = await api.format(7) // 'item-7'
 * // api.format('7') would be a type error.
 * ```
 *
 * @remarks
 * Forwarding n arguments takes O(n) time and temporary space.
 */
export function promisify<This, Args extends unknown[], Result>(
  fn: (this: This, ...args: [...Args, done: Callback<Result>]) => void,
): (this: This, ...args: Args) => Promise<Result> {
  throw new Error('TODO: implement promisify')
}

// Check your work with `node src/practice/check.mjs practice async/promisify`.
