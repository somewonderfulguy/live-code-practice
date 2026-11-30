export type DailyValue = { date: string; value: number }
export type DailyTotal = DailyValue & { total: number }
export function runningTotals(items: readonly DailyValue[]): DailyTotal[] {
  let total = 0
  return items.map(item => {
    total += item.value
    return { ...item, total }
  })
}
export function prefixSums(nums: readonly number[]): number[] {
  let total = 0
  return nums.map(value => (total += value))
}
