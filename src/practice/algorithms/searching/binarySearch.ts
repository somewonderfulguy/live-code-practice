// Input sorted under compare; return any matching index or -1. See README.md.
export function binarySearch<T>(
  sortedArray: readonly T[], target: T, compare: (a: T, b: T) => number,
): number {
  throw new Error('TODO: implement binarySearch')
}
// Numeric ascending version of the same contract.
export function binarySearchSimple(sortedArray: readonly number[], target: number): number {
  throw new Error('TODO: implement binarySearchSimple')
}
