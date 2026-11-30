// Match (), [] and {} in correct nested order. Empty is valid; any other character returns false.
// See this topic README for examples, edge cases and complexity.

export function validParentheses(input: string): boolean {
  const stack: string[] = []
  const opening = new Set(['(', '[', '{'])
  const matching: Record<string, string> = { ')': '(', ']': '[', '}': '{' }
  for (const character of input) {
    if (opening.has(character)) stack.push(character)
    else if (!(character in matching) || stack.pop() !== matching[character]) return false
  }
  return stack.length === 0
}
