/**
 * Return the Fibonacci number at index `n` using memoized recursion.
 * Start with `F(0) = 0` and `F(1) = 1`. Each later value is the sum of the
 * two preceding values. Create a fresh memo for each top-level call.
 *
 * @throws RangeError unless `n` is an integer from 0 through 78 inclusive.
 * Index 78 is the last one whose result is a safe integer in JavaScript.
 *
 * @example
 * ```ts
 * fibonacci(0) // 0
 * fibonacci(2) // 1
 * fibonacci(10) // 55
 * fibonacci(78) // 8944394323791464
 * fibonacci(79) // throws RangeError
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(n) space for the memo and call stack.
 */
export function fibonacci(n: number): number {
  throw new Error('TODO: implement fibonacci')
}

// Check your work with `node src/practice/check.mjs practice algorithms/recursion/fibonacci`.
