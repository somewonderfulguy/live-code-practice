// Recursively compute n!, with 0! = 1. Accept integers 0..18 for safe-integer number results; otherwise RangeError.
// See this topic README for examples, edge cases and complexity.

export function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 18) {
    throw new RangeError('n must be an integer from 0 to 18')
  }
  const product = (value: number): number => value <= 1 ? 1 : value * product(value - 1)
  return product(n)
}
