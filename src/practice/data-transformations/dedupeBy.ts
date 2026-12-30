/**
 * Keep the first item for each key returned by `getKey`, in order of first
 * appearance. Return a fresh array of the original items and leave the input
 * untouched. Empty input returns `[]`.
 *
 * - Call `getKey` once per item in input order, including duplicates. If it
 *   throws, propagate the same error.
 * - Keys can be strings, numbers or symbols. Use Map/Set equality. Two `NaN`
 *   keys match, as do `0` and `-0`. Distinct symbols stay distinct even if
 *   their descriptions match.
 *
 * @example
 * ```ts
 * const users = [
 *   { id: 1, team: 'web' },
 *   { id: 2, team: 'api' },
 *   { id: 3, team: 'web' },
 * ]
 * const leads = dedupeBy(users, user => user.team)
 * leads.map(user => user.id) // [1, 2]
 * leads[0] === users[0]      // true
 *
 * dedupeBy([0, 1, -0, NaN, NaN], n => n) // [0, 1, NaN]
 * ```
 *
 * @remarks
 * Aim for O(n) time plus the cost of calling `getKey` and O(k) extra space
 * for k distinct keys.
 */
export function dedupeBy<T, K extends PropertyKey>(
  items: readonly T[],
  getKey: (item: T) => K,
): T[] {
  throw new Error('TODO: implement dedupeBy')
}

// Check your work with `node src/practice/check.mjs practice data-transformations/dedupeBy`.
