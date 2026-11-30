// Return the longest distinct-character substring length, counted in Unicode code points, not grapheme clusters.
// See this topic README for examples, edge cases and complexity.

export function longestSubstringWithoutRepeatingChars(input: string): number {
  const seen = new Map<string, number>()
  let start = 0
  let index = 0
  let best = 0
  for (const character of input) {
    const previous = seen.get(character)
    if (previous !== undefined) start = Math.max(start, previous + 1)
    seen.set(character, index)
    best = Math.max(best, index - start + 1)
    index++
  }
  return best
}
