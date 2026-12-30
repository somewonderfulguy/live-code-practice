export type Interval = { start: number; end: number }

/**
 * Combine overlapping closed intervals and return them in ascending order
 * by `start`. Inputs can arrive in any order.
 *
 * - Merge intervals that share an endpoint. An interval can also lie
 *   entirely inside another or cover a single point (`start === end`).
 * - Return a fresh array of new records, even for isolated intervals.
 *   Leave the input array and records unchanged.
 *
 * @throws RangeError if any endpoint is nonfinite or `start > end`.
 *
 * @example
 * ```ts
 * mergeIntervals([
 *   { start: 8, end: 9 },
 *   { start: 1, end: 3 },
 *   { start: 4, end: 6 },
 *   { start: 2, end: 4 },
 * ])
 * // [{ start: 1, end: 6 }, { start: 8, end: 9 }]
 * mergeIntervals([]) // []
 * mergeIntervals([{ start: 5, end: 2 }]) // throws RangeError
 * ```
 *
 * @remarks
 * Aim for O(n log n) time and O(n) space.
 */
export function mergeIntervals(intervals: readonly Interval[]): Interval[] {
  throw new Error('TODO: implement mergeIntervals')
}

// Check your work with `node src/practice/check.mjs practice algorithms/arrays/mergeIntervals`.
