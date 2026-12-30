/**
 * Find any index where the element compares equal to `target`. Return `-1`
 * if no match exists or the array is empty. Any matching duplicate is valid.
 *
 * - The input is already sorted under the supplied comparator. Leave it
 *   unchanged and skip any full scan to check its order.
 * - `compare(a, b)` returns a negative value if `a` comes before `b`, zero
 *   for a match and a positive value if `a` comes after `b`. Use this order
 *   even for descending lists or objects.
 *
 * @example
 * ```ts
 * const users = [{ id: 1 }, { id: 3 }, { id: 8 }]
 * binarySearch(users, { id: 3 }, (a, b) => a.id - b.id) // 1
 * binarySearch([9, 6, 3], 6, (a, b) => b - a) // 1
 * binarySearch([9, 6, 3], 4, (a, b) => b - a) // -1
 * ```
 *
 * @remarks
 * Aim for O(log n) comparisons and O(1) extra space.
 */
export function binarySearch<T>(
  sortedArray: readonly T[], target: T, compare: (a: T, b: T) => number,
): number {
  throw new Error('TODO: implement binarySearch')
}

/**
 * Implement binary search for finite numbers sorted in ascending order.
 * Return any matching index, or `-1` for a missing target. Leave the input
 * untouched and keep the same time and space targets.
 *
 * @example
 * ```ts
 * binarySearchSimple([1, 3, 5], 3) // 1
 * binarySearchSimple([1, 3, 3, 5], 3) // 1 or 2
 * binarySearchSimple([1, 3, 5], 2) // -1
 * binarySearchSimple([], 2) // -1
 * ```
 */
export function binarySearchSimple(sortedArray: readonly number[], target: number): number {
  throw new Error('TODO: implement binarySearchSimple')
}

// Check both functions with `node src/practice/check.mjs practice algorithms/searching/binarySearch`.
