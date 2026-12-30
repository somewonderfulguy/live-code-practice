/**
 * Return two original indices `[i, j]` with `i < j` whose values add up to
 * `target`. Return `null` when no such pair exists.
 *
 * - Choose the smallest possible `j`. If several pairs end at that index,
 *   choose the smallest `i` among them.
 * - Equal values at different positions can form a pair. Use each position
 *   at most once. Do not sort or mutate the input.
 * - Assume all values, the target and intermediate arithmetic stay in the
 *   safe integer range. Negative numbers and zero are valid.
 *
 * @example
 * ```ts
 * twoSum([1, 2, 3, 4], 5) // [1, 2] finishes earlier than [0, 3]
 * twoSum([2, 2, 3], 5) // [0, 2] uses the first 2
 * twoSum([3, 3], 6) // [0, 1]
 * twoSum([3], 6) // null
 * twoSum([], 0) // null
 * ```
 *
 * @remarks
 * Aim for O(n) expected time and O(n) extra space.
 */
export function twoSum(numbers: readonly number[], target: number): [number, number] | null {
  throw new Error('TODO: implement twoSum')
}

// Check your work with `node src/practice/check.mjs practice algorithms/arrays/twoSum`.
