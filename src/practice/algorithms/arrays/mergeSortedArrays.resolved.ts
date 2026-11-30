// Merge two ascending finite-number arrays, retaining duplicates; do not mutate either input.
// See this topic README for examples, edge cases and complexity.

export function mergeSortedArrays(a: readonly number[], b: readonly number[]): number[] {
  const result: number[] = []
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i]! <= b[j]!) result.push(a[i++]!)
    else result.push(b[j++]!)
  }
  while (i < a.length) result.push(a[i++]!)
  while (j < b.length) result.push(b[j++]!)
  return result
}
