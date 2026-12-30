/**
 * Find the first floor where a dropped crystal ball breaks. Each index is
 * a floor. All safe floors (`false`) come before all breaking floors (`true`).
 * Return the first `true` index, or `-1` if every floor is safe.
 *
 * You have two balls. Each `true` reading costs one ball. Use square-root
 * jumps followed by a bounded scan. Include the last partial block and
 * leave the input unchanged.
 *
 * @example
 * ```ts
 * twoCrystalBalls([false, false, true, true]) // 2
 * twoCrystalBalls([false, false, false, false, true]) // 4
 * twoCrystalBalls([true, true]) // 0
 * twoCrystalBalls([false]) // -1
 * twoCrystalBalls([]) // -1
 * ```
 *
 * @remarks
 * Aim for O(√n) time and indexed reads, with O(1) extra space.
 */
export function twoCrystalBalls(breaks: readonly boolean[]): number {
  throw new Error('TODO: implement twoCrystalBalls')
}

// Check your work with `node src/practice/check.mjs practice algorithms/searching/twoCrystalBalls`.
