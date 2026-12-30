/**
 * Check that every bracket has a matching partner and the pairs nest
 * correctly. A closing bracket must match the most recent unmatched opener.
 *
 * Only `()`, `[]` and `{}` are allowed. Return `false` for any other
 * character, including a space. The empty string is valid.
 *
 * @example
 * ```ts
 * validParentheses('') // true
 * validParentheses('{[()]}[]') // true
 * validParentheses('([)]') // false because the pairs cross
 * validParentheses('(()') // false
 * validParentheses(']') // false
 * validParentheses('(a)') // false
 * ```
 *
 * @remarks
 * Aim for O(n) time and at most O(n) extra space.
 */
export function validParentheses(input: string): boolean {
  throw new Error('TODO: implement validParentheses')
}

// Check your work with `node src/practice/check.mjs practice algorithms/strings/validParentheses`.
