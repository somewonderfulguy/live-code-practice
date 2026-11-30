// Maximum sum of a contiguous fixed-size window. Invalid k returns null; finite input numbers are assumed.
// See this topic README for examples, edge cases and complexity.

export function maxSubarraySumOfSizeK(nums: readonly number[], k: number): number | null {
  if (!Number.isInteger(k) || k <= 0 || k > nums.length) return null
  let sum = 0
  for (let i = 0; i < k; i++) sum += nums[i]!
  let best = sum
  for (let i = k; i < nums.length; i++) {
    sum += nums[i]! - nums[i - k]!
    best = Math.max(best, sum)
  }
  return best
}
