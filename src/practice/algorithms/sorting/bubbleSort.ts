/**
 * Sort finite numbers in ascending order using bubble sort. Update the
 * input in place and return the same array, including for empty arrays
 * and arrays with one element.
 *
 * - Compare neighbors and swap them only when the left value is larger.
 *   Keep equal values in their original order.
 * - Shorten each pass and stop when a pass makes no swaps. Do not use
 *   the built-in sort.
 *
 * @example
 * ```ts
 * const values = [3, -1, 3, 0]
 * const sorted = bubbleSort(values)
 * sorted === values // true
 * values // [-1, 0, 3, 3]
 * bubbleSort([]) // []
 * ```
 *
 * @remarks
 * Aim for O(n) time on sorted input, O(n²) average and worst-case time,
 * and O(1) extra space.
 */
export function bubbleSort(numbers: number[]): number[] {
  throw new Error('TODO: implement bubbleSort')
}

// Check your work with `node src/practice/check.mjs practice algorithms/sorting/bubbleSort`.
