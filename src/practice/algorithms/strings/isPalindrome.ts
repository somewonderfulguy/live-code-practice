/**
 * Check whether the input reads the same forward and backward. Compare
 * ASCII letters case-insensitively, keep digits `0` through `9` and skip
 * all other characters. Return `true` if nothing remains.
 *
 * @example
 * ```ts
 * isPalindromePointers('Level!') // true
 * isPalindromePointers('A1 a') // true
 * isPalindromePointers('banana') // false
 * isPalindromePointers('!? ') // true
 * ```
 *
 * @remarks
 * Use two pointers moving inward, skipping ignored characters as you go.
 * Aim for O(n) time and O(1) extra space without building a cleaned string.
 */
export function isPalindromePointers(input: string): boolean {
  throw new Error('TODO: implement isPalindromePointers')
}

/**
 * Check the same palindrome rule using a reversed copy. Keep only ASCII
 * letters and digits, normalize case and compare with the reversed text.
 * An empty normalized string still counts as a palindrome.
 *
 * @example
 * ```ts
 * isPalindromeReverse('Was it a car or a cat I saw?') // true
 * isPalindromeReverse('0P') // false
 * isPalindromeReverse('') // true
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(n) extra space.
 */
export function isPalindromeReverse(input: string): boolean {
  throw new Error('TODO: implement isPalindromeReverse')
}

// Check both functions with `node src/practice/check.mjs practice algorithms/strings/isPalindrome`.
