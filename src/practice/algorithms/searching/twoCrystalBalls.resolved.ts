// Monotonic false-then-true input. Return first true index or -1, with O(sqrt(n)) indexed reads.
// See this topic README for examples, edge cases and complexity.

export function twoCrystalBalls(breaks: readonly boolean[]): number {
  if (breaks.length === 0) return -1
  const step = Math.max(1, Math.floor(Math.sqrt(breaks.length)))
  let end = step - 1
  for (; end < breaks.length; end += step) {
    if (breaks[end]) break
  }
  const start = end - step + 1
  for (let i = start; i <= Math.min(end, breaks.length - 1); i++) {
    if (breaks[i]) return i
  }
  return -1
}
