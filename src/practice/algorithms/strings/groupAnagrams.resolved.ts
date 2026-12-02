// Lowercase ASCII a-z only. Preserve first-seen groups and within-group order.
// Counting costs O(total characters + 26 * word count); sorting each word instead
// gives a simpler key at O(sum of wordLength * log(wordLength)).
export function groupAnagrams(words: readonly string[]): string[][] {
  const groups = new Map<string, string[]>()
  for (const word of words) {
    const counts = new Array<number>(26).fill(0)
    for (let index = 0; index < word.length; index++) {
      const letter = word.charCodeAt(index) - 97
      counts[letter] = counts[letter]! + 1
    }
    // Separators distinguish counts such as [1, 11] and [11, 1].
    const signature = counts.join(',')
    const group = groups.get(signature)
    if (group) group.push(word)
    else groups.set(signature, [word])
  }
  return [...groups.values()]
}
