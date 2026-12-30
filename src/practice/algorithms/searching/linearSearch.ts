/**
 * Scan an array in any order and return `true` as soon as an element
 * strictly equals `needle` (`===`). Return `false` if no match exists,
 * including when the array is empty. Leave the input unchanged.
 *
 * @example
 * ```ts
 * const user = { id: 7 }
 * linearSearch([user], user) // true
 * linearSearch([user], { id: 7 }) // false because this is a different object
 * linearSearch([NaN], NaN) // false
 * linearSearch([], 7) // false
 * ```
 *
 * @remarks
 * Aim for O(n) worst-case time and O(1) extra space.
 */
export function linearSearch<T>(haystack: readonly T[], needle: T): boolean {
  throw new Error('TODO: implement linearSearch')
}

// Check your work with `node src/practice/check.mjs practice algorithms/searching/linearSearch`.
