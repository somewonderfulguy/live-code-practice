/**
 * Implement a stable merge sort. Return a fresh array, even when given
 * zero or one item. Keep the original item references and leave both
 * the input array and its records untouched.
 *
 * - The comparator returns a negative number when the left item comes
 *   first, zero for a tie and a positive number when the right comes first.
 *   Preserve the original order of ties. Let comparator errors propagate.
 * - Split the range, sort both halves and merge them with a reusable buffer.
 *   Do not call the built-in sort.
 *
 * @example
 * ```ts
 * const items = [
 *   { id: 'a', score: 2 },
 *   { id: 'b', score: 1 },
 *   { id: 'c', score: 2 },
 * ]
 * const sorted = mergeSort(items, (a, b) => a.score - b.score)
 * sorted.map(item => item.id) // ['b', 'a', 'c']
 * sorted[1] === items[0] // true
 * mergeSort([1, 3, 2], (a, b) => b - a) // [3, 2, 1]
 * ```
 *
 * @remarks
 * Aim for O(n log n) comparisons, O(n) array storage and O(log n) stack
 * space. Assume the comparator defines a consistent order.
 */
export function mergeSort<T>(
  _items: readonly T[],
  _compare: (left: T, right: T) => number,
): T[] {
  throw new Error('TODO: implement mergeSort')
}

// Check your work with `node src/practice/check.mjs practice algorithms/sorting/mergeSort`.
