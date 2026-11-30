export function binarySearch<T>(
  sortedArray: readonly T[], target: T, compare: (a: T, b: T) => number,
): number {
  let left = 0
  let right = sortedArray.length - 1
  while (left <= right) {
    const middle = left + Math.floor((right - left) / 2)
    const order = compare(sortedArray[middle]!, target)
    if (order === 0) return middle
    if (order < 0) left = middle + 1
    else right = middle - 1
  }
  return -1
}
export function binarySearchSimple(sortedArray: readonly number[], target: number): number {
  return binarySearch(sortedArray, target, (a, b) => a - b)
}
