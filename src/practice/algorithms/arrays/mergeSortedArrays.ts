/**
 * Merge two ascending arrays of finite numbers into one ascending array.
 * Keep every occurrence, including values that appear in both inputs.
 *
 * Leave both inputs untouched. Return a fresh array even when one or both
 * inputs are empty.
 *
 * @example
 * ```ts
 * mergeSortedArrays([1, 1, 3], [1, 2, 2]) // [1, 1, 1, 2, 2, 3]
 * mergeSortedArrays([], [-3, 4]) // [-3, 4]
 * mergeSortedArrays([], []) // []
 * ```
 *
 * @remarks
 * For input lengths n and m, aim for O(n + m) time and O(1) working space
 * plus the O(n + m) result. Use the existing order to avoid sorting again.
 */
export function mergeSortedArrays(a: readonly number[], b: readonly number[]): number[] {
  throw new Error('TODO: implement mergeSortedArrays')
}

// Check your work with `node src/practice/check.mjs practice algorithms/arrays/mergeSortedArrays`.
