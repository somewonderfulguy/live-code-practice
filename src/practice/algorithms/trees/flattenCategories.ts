export type Category = { id: string; name: string; children?: readonly Category[] }
export type FlatCategory = {
  id: string
  name: string
  parentId: string | null
  depth: number
  path: string[]
}

/**
 * Turn a forest of categories into a flat array of new records. Traverse
 * depth first, visiting each parent before its children. Keep roots and
 * siblings in input order.
 *
 * - Keep each node's ID and name. Roots have `parentId: null` and depth 0.
 *   Each child gets its direct parent's ID and a depth one greater.
 * - Give each record its own `path` of names from its root through itself.
 * - Assume a finite, acyclic forest. Missing or empty `children` means a
 *   leaf. Leave all input arrays and nodes untouched.
 *
 * @example
 * ```ts
 * flattenCategories([
 *   { id: 'a', name: 'Art', children: [{ id: 'p', name: 'Paint' }] },
 *   { id: 'b', name: 'Books' },
 * ])
 * // [
 * //   { id: 'a', name: 'Art', parentId: null, depth: 0, path: ['Art'] },
 * //   { id: 'p', name: 'Paint', parentId: 'a', depth: 1, path: ['Art', 'Paint'] },
 * //   { id: 'b', name: 'Books', parentId: null, depth: 0, path: ['Books'] },
 * // ]
 * flattenCategories([]) // []
 * ```
 *
 * @remarks
 * For n nodes, tree height h and P total names across all output paths,
 * aim for O(n + P) time and result space with O(h) working space.
 * A chain of n nodes produces n(n + 1)/2 path entries.
 */
export function flattenCategories(categories: readonly Category[]): FlatCategory[] {
  throw new Error('TODO: implement flattenCategories')
}

// Check your work with `node src/practice/check.mjs practice algorithms/trees/flattenCategories`.
