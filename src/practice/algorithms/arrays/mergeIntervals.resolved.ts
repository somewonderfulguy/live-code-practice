// Merge overlapping AND touching intervals into new sorted records. Reject invalid intervals with RangeError.
// See this topic README for examples, edge cases and complexity.
export type Interval = { start: number; end: number }
export function mergeIntervals(intervals: readonly Interval[]): Interval[] {
  for (const { start, end } of intervals) {
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) {
      throw new RangeError('Intervals require finite start <= end')
    }
  }
  const sorted = intervals.map(interval => ({ ...interval })).sort((a, b) => a.start - b.start)
  const result: Interval[] = []
  for (const interval of sorted) {
    const last = result[result.length - 1]
    if (last && interval.start <= last.end) last.end = Math.max(last.end, interval.end)
    else result.push(interval)
  }
  return result
}
