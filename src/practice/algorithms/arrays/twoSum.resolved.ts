// Return the first matching pair by second index, then earliest first index.
// Inputs and relevant arithmetic must be safe integers. O(n) time and O(n) space.
export function twoSum(numbers: readonly number[], target: number): [number, number] | null {
  const firstIndices = new Map<number, number>()
  for (let secondIndex = 0; secondIndex < numbers.length; secondIndex++) {
    const value = numbers[secondIndex]!
    const firstIndex = firstIndices.get(target - value)
    // Look up before inserting so a value cannot be paired with itself.
    if (firstIndex !== undefined) return [firstIndex, secondIndex]
    if (!firstIndices.has(value)) firstIndices.set(value, secondIndex)
  }
  return null
}
