export type Normalized<T> = { entities: Record<number, T>; byId: number[] }

/**
 * Turn an array of records with numeric IDs into a lookup object and an ordered
 * list of IDs. Return a fresh `{ entities, byId }` on each call.
 *
 * - `entities[id]` holds the last record with that ID. Keep the original object
 *   reference and all its fields. Leave the input array and records untouched.
 * - `byId` lists each ID once, in the order it first appeared. A later record
 *   with the same ID replaces the stored value without moving the ID.
 *
 * @example
 * ```ts
 * const users = [
 *   { id: 7, name: 'Ann' },
 *   { id: 2, name: 'Lin' },
 *   { id: 7, name: 'Anna' },
 * ]
 *
 * const result = normalize(users)
 * // Expected result
 * // {
 * //   entities: {
 * //     2: { id: 2, name: 'Lin' },
 * //     7: { id: 7, name: 'Anna' },
 * //   },
 * //   byId: [7, 2],
 * // }
 *
 * result.entities[7] === users[2] // true
 * normalize([]) // { entities: {}, byId: [] }
 * ```
 *
 * @remarks
 * In this example, `Object.keys(result.entities)` gives `['2', '7']` because
 * JavaScript enumerates these numeric keys in ascending order. The first user
 * had ID 7, so `byId` must still start with 7.
 *
 * Aim for O(n) time and O(k) space for n records and k distinct IDs.
 */
export function normalize<T extends { id: number }>(
  items: readonly T[]
): Normalized<T> {
  throw new Error('TODO: implement normalize')
}

/**
 * Implement the same behavior as `normalize` using a different approach.
 * For example, if you used a loop above, try `reduce` here. Keep the same
 * time and space targets. Copying the entire result on every iteration can
 * make the runtime quadratic.
 *
 * @example
 * ```ts
 * const draft = { id: 4, published: false }
 * const live = { id: 4, published: true }
 * normalizeTwo([draft, live]) // { entities: { 4: live }, byId: [4] }
 * ```
 */
export function normalizeTwo<T extends { id: number }>(
  items: readonly T[]
): Normalized<T> {
  throw new Error('TODO: implement companion exercise')
}

// Check both functions with `node src/practice/check.mjs practice data-transformations/normalize`.
