export function isPalindromePointers(input: string): boolean {
  let left = 0
  let right = input.length - 1
  const isAlphanumeric = (character: string) => /^[a-z0-9]$/i.test(character)
  while (left < right) {
    if (!isAlphanumeric(input[left]!)) { left++; continue }
    if (!isAlphanumeric(input[right]!)) { right--; continue }
    if (input[left]!.toLowerCase() !== input[right]!.toLowerCase()) return false
    left++
    right--
  }
  return true
}
export function isPalindromeReverse(input: string): boolean {
  const normalized = input.toLowerCase().replace(/[^a-z0-9]/g, '')
  return normalized === [...normalized].reverse().join('')
}
