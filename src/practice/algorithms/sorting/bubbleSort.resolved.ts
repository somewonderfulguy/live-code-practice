// Sort finite numbers ascending IN PLACE, returning the original array. Early exit on a no-swap pass.
// See this topic README for examples, edge cases and complexity.

export function bubbleSort(numbers: number[]): number[] {
  for (let end = numbers.length - 1; end > 0; end--) {
    let swapped = false
    for (let i = 0; i < end; i++) {
      if (numbers[i]! > numbers[i + 1]!) {
        const value = numbers[i]!
        numbers[i] = numbers[i + 1]!
        numbers[i + 1] = value
        swapped = true
      }
    }
    if (!swapped) break
  }
  return numbers
}
