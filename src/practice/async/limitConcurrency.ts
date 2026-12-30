export type Task<T> = () => T | PromiseLike<T>
export type SettledResult<T> =
  | { status: 'fulfilled'; value: T }
  | { status: 'rejected'; reason: unknown }

/**
 * Run an array of tasks with at most `limit` calls in flight. Each task starts
 * when you call it and may return a value or a promise-like object.
 *
 * - Start tasks once each in array order. Fill all available slots. As soon
 *   as a task finishes, use its slot for the next waiting task.
 * - Fulfill with results in input order, even if tasks finish out of order.
 *   Leave the array unchanged. An empty list fulfills with `[]`.
 * - On the first observed rejection or synchronous throw, reject promptly
 *   with the original reason and stop starting tasks. Let active tasks finish
 *   and handle their outcomes, including late rejections.
 * - For both functions, reject with `RangeError` unless `limit` is a positive
 *   safe integer. Validate before starting work, even for an empty list.
 *
 * @example
 * ```ts
 * const tasks = [
 *   () => new Promise<string>(resolve => setTimeout(() => resolve('A'), 20)),
 *   () => Promise.resolve('B'),
 *   () => 'C',
 * ]
 * await limitConcurrency(tasks, 2) // ['A', 'B', 'C']
 * // A and B start together. When B finishes, C can start while A is pending.
 * ```
 *
 * @remarks
 * A limit of 1 runs tasks sequentially. Aim for O(n) scheduling work and
 * result space with at most min(limit, n) active tasks.
 */
export function limitConcurrency<T>(tasks: readonly Task<T>[], limit: number): Promise<T[]> {
  throw new Error('TODO: implement limitConcurrency')
}

/**
 * Keep the same scheduling and validation rules, but continue after failures.
 * Wait for all tasks and return a tagged outcome for each in input order.
 * Preserve thrown values and rejection reasons. Only an invalid limit rejects
 * the whole call.
 *
 * @example
 * ```ts
 * await limitConcurrencySettled([() => Promise.reject('offline'), () => 42], 1)
 * // [{ status: 'rejected', reason: 'offline' }, { status: 'fulfilled', value: 42 }]
 * ```
 */
export function limitConcurrencySettled<T>(
  tasks: readonly Task<T>[],
  limit: number,
): Promise<SettledResult<T>[]> {
  throw new Error('TODO: implement companion exercise')
}

// Check both functions with `node src/practice/check.mjs practice async/limitConcurrency`.
