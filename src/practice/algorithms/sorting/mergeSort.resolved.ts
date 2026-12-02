// One result array and one reusable merge buffer keep peak storage linear.
export function mergeSort<T>(
  items: readonly T[],
  compare: (left: T, right: T) => number,
): T[] {
  const result = items.slice()
  const buffer = new Array<T>(result.length)

  const sortRange = (start: number, end: number): void => {
    if (end - start < 2) return
    const middle = start + Math.floor((end - start) / 2)
    sortRange(start, middle)
    sortRange(middle, end)

    for (let index = start; index < end; index++) buffer[index] = result[index]!
    let left = start
    let right = middle

    for (let output = start; output < end; output++) {
      if (left >= middle) {
        result[output] = buffer[right++]!
      } else if (right >= end) {
        result[output] = buffer[left++]!
      } else if (compare(buffer[left]!, buffer[right]!) <= 0) {
        // Prefer the left run on ties, retaining the input's relative order.
        result[output] = buffer[left++]!
      } else {
        result[output] = buffer[right++]!
      }
    }
  }

  sortRange(0, result.length)
  return result
}
