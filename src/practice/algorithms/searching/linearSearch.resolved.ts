// Return whether any value strictly equals needle (===); object identity matters and NaN never matches.
// See this topic README for examples, edge cases and complexity.

export function linearSearch<T>(haystack: readonly T[], needle: T): boolean {
  for (const item of haystack) if (item === needle) return true
  return false
}
