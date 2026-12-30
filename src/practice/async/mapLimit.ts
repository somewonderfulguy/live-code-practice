/**
 * Map an array with at most `limit` calls in flight. Implement the scheduling
 * here without importing the solution to `limitConcurrency`.
 *
 * - Call `mapper(item, index)` once for each started item, in input order.
 *   Accept values and promise-like results. Fill available slots and start
 *   the next item whenever a slot opens.
 * - Return a promise for a new array in input order, regardless of completion
 *   order. Leave the items untouched. Empty input fulfills with `[]`.
 * - As soon as you observe a throw or rejection, reject with that same reason
 *   and stop starting new calls. Observe the remaining in-flight calls so
 *   late rejections are handled. Their work continues.
 * - Require a positive safe integer for `limit`. Otherwise reject the promise
 *   with `RangeError` before any mapper calls, even for empty input.
 *
 * @example
 * ```ts
 * await mapLimit([2, 4, 6], 2, async (value, index) => value + index)
 * // [2, 5, 8]
 * // If index 1 finishes first, index 2 starts while index 0 is still busy.
 *
 * await mapLimit(['a', 'b'], 1, value => value.toUpperCase()) // ['A', 'B']
 * ```
 *
 * @remarks
 * Aim for O(n) scheduling work and result space, excluding the mapper's
 * own costs. At most min(limit, n) calls can be active.
 */
export function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  mapper: (item: T, index: number) => R | PromiseLike<R>,
): Promise<R[]> {
  throw new Error('TODO: implement mapLimit')
}

// Check your work with `node src/practice/check.mjs practice async/mapLimit`.
