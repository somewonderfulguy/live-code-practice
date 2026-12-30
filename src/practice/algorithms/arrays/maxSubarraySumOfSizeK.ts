/**
 * Find the largest sum of exactly `k` consecutive entries in `nums`.
 * The input contains finite numbers. Leave it unchanged.
 *
 * - Return `null` unless `k` is an integer from 1 through `nums.length`.
 *   This rules out empty input, fractional sizes, `NaN` and infinity.
 * - When every entry is negative, the best sum is still negative.
 *
 * @example
 * ```ts
 * maxSubarraySumOfSizeK([2, 1, 5, 1, 3, 2], 3) // 9 from [5, 1, 3]
 * maxSubarraySumOfSizeK([-1, -2, -3], 2) // -3
 * maxSubarraySumOfSizeK([1, 2], 3) // null
 * maxSubarraySumOfSizeK([], 1) // null
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(1) extra space, even when `k` is large.
 */
export function maxSubarraySumOfSizeK(nums: readonly number[], k: number): number | null {
  throw new Error('TODO: implement maxSubarraySumOfSizeK')
}

// Check your work with `node src/practice/check.mjs practice algorithms/arrays/maxSubarraySumOfSizeK`.
