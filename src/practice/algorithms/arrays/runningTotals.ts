// Preserve input order, dates and values. Dates are labels, not sort instructions.
// Return new records; do not mutate inputs. See README.md.
export type DailyValue = { date: string; value: number }
export type DailyTotal = DailyValue & { total: number }
export function runningTotals(items: readonly DailyValue[]): DailyTotal[] {
  throw new Error('TODO: implement runningTotals')
}
export function prefixSums(nums: readonly number[]): number[] {
  throw new Error('TODO: implement prefixSums')
}
