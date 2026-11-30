// Equal adjacent values in sorted input form one run.
export function removeDuplicatesFromSortedArray(nums: readonly number[]): number[] {
  const result: number[] = []
  for (const value of nums) {
    if (result.length === 0 || result[result.length - 1] !== value) result.push(value)
  }
  return result
}
export function removeDuplicatesInPlace(nums: number[]): number {
  let write = 0
  for (const value of nums) {
    if (write === 0 || nums[write - 1] !== value) nums[write++] = value
  }
  return write
}
