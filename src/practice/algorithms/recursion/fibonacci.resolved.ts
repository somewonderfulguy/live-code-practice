// Recursively compute F(0)=0,F(1)=1 with memoization. Accept integers 0..78 (safe integer); otherwise RangeError.
// See this topic README for examples, edge cases and complexity.

export function fibonacci(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 78) {
    throw new RangeError('n must be an integer from 0 to 78')
  }
  const memo = new Map<number, number>([[0, 0], [1, 1]])
  const visit = (index: number): number => {
    const cached = memo.get(index)
    if (cached !== undefined) return cached
    const result = visit(index - 1) + visit(index - 2)
    memo.set(index, result)
    return result
  }
  return visit(n)
}
