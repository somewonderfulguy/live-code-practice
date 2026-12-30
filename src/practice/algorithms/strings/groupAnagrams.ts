/**
 * Group words that contain exactly the same number of each letter. Inputs
 * use only lowercase ASCII letters `a` through `z`. Empty strings are valid.
 *
 * - Order groups by their first appearance. Within a group, keep the
 *   original word order and every duplicate.
 * - Return a fresh outer array and an independent array for each group.
 *   Leave the input unchanged.
 *
 * @example
 * ```ts
 * groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])
 * // [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
 * groupAnagrams(['abb', 'aab', 'bab']) // [['abb', 'bab'], ['aab']]
 * groupAnagrams(['', 'a', '', 'a']) // [['', ''], ['a', 'a']]
 * groupAnagrams([]) // []
 * ```
 *
 * @remarks
 * Use a key based on 26 letter counts. Keep the boundaries between counts
 * unambiguous so `[1, 11]` and `[11, 1]` produce different keys.
 * For n words, C total characters and g groups, aim for O(C + 26n) time
 * plus key serialization and O(26g + n) space including the result.
 */
export function groupAnagrams(words: readonly string[]): string[][] {
  throw new Error('TODO: implement groupAnagrams')
}

// Check your work with `node src/practice/check.mjs practice algorithms/strings/groupAnagrams`.
