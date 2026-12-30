/**
 * Return the length of the longest contiguous stretch of text with no
 * repeated character. Count Unicode code points as you iterate the string.
 *
 * - An emoji such as `😀` counts once even though it occupies two UTF-16
 *   code units. Count combining marks as separate code points.
 * - Spaces and punctuation count. Return 0 for an empty string.
 *
 * @example
 * ```ts
 * longestSubstringWithoutRepeatingChars('pwwkew') // 3 for 'wke'
 * longestSubstringWithoutRepeatingChars('abba') // 2 for 'ab' or 'ba'
 * longestSubstringWithoutRepeatingChars('😀a😀b') // 3 for 'a😀b'
 * longestSubstringWithoutRepeatingChars('a a') // 2
 * longestSubstringWithoutRepeatingChars('') // 0
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(k) extra space for n code points and k distinct
 * code points. Avoid copying or rescanning every candidate substring.
 */
export function longestSubstringWithoutRepeatingChars(input: string): number {
  throw new Error('TODO: implement longestSubstringWithoutRepeatingChars')
}

// Check your work with `node src/practice/check.mjs practice algorithms/strings/longestSubstringWithoutRepeatingChars`.
