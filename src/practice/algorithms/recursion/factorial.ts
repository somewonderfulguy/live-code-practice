/**
 * Compute `n!` recursively. Multiply the positive integers from 1 through
 * `n`, with `0! = 1` as the empty product.
 *
 * @throws RangeError unless `n` is an integer from 0 through 18 inclusive.
 * This bound keeps the result within JavaScript's safe integer range.
 *
 * @example
 * ```ts
 * factorial(0) // 1
 * factorial(5) // 120
 * factorial(18) // 6402373705728000
 * factorial(19) // throws RangeError
 * factorial(2.5) // throws RangeError
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(n) call stack space.
 */
export function factorial(n: number): number {
  throw new Error('TODO: implement factorial')
}

// Check your work with `node src/practice/check.mjs practice algorithms/recursion/factorial`.
