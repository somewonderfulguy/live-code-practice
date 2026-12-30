/**
 * Return one copy of each distinct number in ascending order. The input
 * contains finite numbers already sorted in ascending order.
 *
 * Leave the input unchanged. Always return a fresh array, including when
 * the input is empty or all values are already distinct.
 *
 * @example
 * ```ts
 * removeDuplicatesFromSortedArray([-2, -2, 0, 1, 1]) // [-2, 0, 1]
 * removeDuplicatesFromSortedArray([3, 3, 3]) // [3]
 * removeDuplicatesFromSortedArray([]) // []
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(1) working space plus the result. Skip sorting.
 */
export function removeDuplicatesFromSortedArray(nums: readonly number[]): number[] {
  throw new Error('TODO: implement removeDuplicatesFromSortedArray')
}

/**
 * Write the distinct numbers into the front of the same sorted array, in
 * ascending order. Return their count `k`. Only the first `k` entries matter.
 * You can leave the remaining entries in place or shorten the array.
 *
 * @example
 * ```ts
 * const values = [-2, -2, 0, 1, 1]
 * const k = removeDuplicatesInPlace(values) // 3
 * values.slice(0, k) // [-2, 0, 1]
 * removeDuplicatesInPlace([]) // 0
 * ```
 *
 * @remarks
 * Use O(n) time and O(1) extra space. Do not sort or use a `Set`.
 */
export function removeDuplicatesInPlace(nums: number[]): number {
  throw new Error('TODO: implement removeDuplicatesInPlace')
}

// Check both functions with `node src/practice/check.mjs practice algorithms/arrays/removeDuplicatesFromSortedArray`.
