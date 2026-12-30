export type DailyValue = { date: string; value: number }
export type DailyTotal = DailyValue & { total: number }

/**
 * Add a running total to each daily record. The total at each position
 * includes the current value and every value before it.
 *
 * - Keep each date and value in input order, even when dates repeat or
 *   appear out of order. Values are finite and can be negative or zero.
 * - Return a fresh array of new records. Leave the input untouched.
 *
 * @example
 * ```ts
 * runningTotals([
 *   { date: 'Tue', value: 10 },
 *   { date: 'Mon', value: -3 },
 *   { date: 'Mon', value: 0 },
 * ])
 * // [
 * //   { date: 'Tue', value: 10, total: 10 },
 * //   { date: 'Mon', value: -3, total: 7 },
 * //   { date: 'Mon', value: 0, total: 7 },
 * // ]
 * runningTotals([]) // []
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(1) working space plus the O(n) result.
 */
export function runningTotals(items: readonly DailyValue[]): DailyTotal[] {
  throw new Error('TODO: implement runningTotals')
}

/**
 * Compute the same running totals for an array of finite numbers. Return a
 * new array whose entry at index `i` sums the input from index 0 through `i`.
 * Leave the input unchanged and keep the same time and space targets.
 *
 * @example
 * ```ts
 * prefixSums([1, -2, 0, 4]) // [1, -1, -1, 3]
 * prefixSums([]) // []
 * ```
 */
export function prefixSums(nums: readonly number[]): number[] {
  throw new Error('TODO: implement prefixSums')
}

// Check both functions with `node src/practice/check.mjs practice algorithms/arrays/runningTotals`.
