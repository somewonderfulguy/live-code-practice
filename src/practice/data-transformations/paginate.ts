export type PaginatedResult<T> = {
  items: T[]
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

/**
 * Return one page of items in their original order, plus the page information.
 * Pages start at 1 and hold at most `pageSize` items. The last page may be shorter.
 * Return a fresh array containing the original elements. Leave the input untouched.
 *
 * - `totalItems` counts the entire input. `totalPages` counts all populated pages,
 *   including a partially filled last page.
 * - `hasNextPage` is true if a later page contains items. `hasPrevPage` is true
 *   if any earlier page contains items.
 * - For a page below 1, return page 1. For a page past the end, keep the
 *   requested page number and return an empty `items` array.
 * - Empty input has zero pages and both flags are false for every page.
 *
 * @throws RangeError if either `page` or `pageSize` is outside the safe integer
 * range, fractional, `NaN`, or infinite. Also throw if `pageSize` is less than 1.
 *
 * @example
 * ```ts
 * const numbers = [1, 2, 3, 4, 5]
 * const result = paginate(numbers, 2, 2)
 * // Expected result
 * // {
 * //   items: [3, 4],
 * //   page: 2,
 * //   pageSize: 2,
 * //   totalItems: 5,
 * //   totalPages: 3,
 * //   hasNextPage: true,
 * //   hasPrevPage: true,
 * // }
 *
 * paginate(numbers, 0, 2).items // [1, 2] on page 1
 * paginate(numbers, 3, 2).items // [5] on the last page
 * paginate(numbers, 9, 2).items // [] on page 9
 *
 * paginate(numbers, 9, 2).hasPrevPage // true because page 3 has items
 * paginate([], 9, 2).hasPrevPage      // false because there are no items
 * paginate(numbers, 1, 0)             // throws RangeError
 * ```
 *
 * @remarks
 * Aim for O(k) time and result space for k items on the returned page.
 */
export function paginate<T>(
  items: readonly T[],
  page: number,
  pageSize: number
): PaginatedResult<T> {
  throw new Error('TODO: implement paginate')
}

// Check your work with `node src/practice/check.mjs practice data-transformations/paginate`.
