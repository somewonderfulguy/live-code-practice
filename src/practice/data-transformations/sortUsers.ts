export type User = { id: number; name: string; score: number; createdAt: string }

/**
 * Return the users in order from highest to lowest score.
 *
 * - Break score ties by sorting names in ascending order using JavaScript's
 *   case-sensitive string comparison (`<` and `>`). For example, 'Bob' comes
 *   before 'adam'. Locale-specific sorting can give a different order.
 * - If both score and name match, keep those users in their original order.
 *
 * @example
 * ```ts
 * const users = [
 *   { id: 1, name: 'adam', score: 90, createdAt: '2026-01-10T12:00:00Z' },
 *   { id: 2, name: 'Bob',  score: 90, createdAt: '2026-01-11T12:00:00Z' },
 *   { id: 3, name: 'Zoe',  score: 95, createdAt: '2026-01-12T12:00:00Z' },
 *   { id: 4, name: 'Bob',  score: 90, createdAt: '2026-01-13T12:00:00Z' },
 * ]
 *
 * const result = sortUsers(users)
 * result.map(user => user.id) // [3, 2, 4, 1]
 * result[0] === users[2]      // true
 * ```
 *
 * Zoe has the highest score. Both users named 'Bob' come before 'adam'.
 * Their scores and names match, so ID 2 stays ahead of ID 4.
 *
 * @remarks
 * For both functions, return a new array containing the original user objects.
 * Leave the input array and records untouched. Empty input returns a fresh `[]`.
 * Aim for O(n log n) comparisons and O(n) extra space.
 */
export function sortUsers(users: readonly User[]): User[] {
  throw new Error('TODO: implement sortUsers')
}

/**
 * Return the users in order from newest to oldest `createdAt`. Accept ISO
 * date-time strings with an explicit time zone, such as `Z` or `+02:00`.
 * Compare the instants they represent. If two dates refer to the same instant,
 * keep those users in input order, regardless of their scores or names.
 *
 * @throws RangeError if any `createdAt` cannot be parsed, even for a single user.
 *
 * @example
 * ```ts
 * const ada = { id: 1, name: 'Ada', score: 90, createdAt: '2026-01-10T12:00:00+02:00' }
 * const lin = { id: 2, name: 'Lin', score: 95, createdAt: '2026-01-10T10:00:00Z' }
 * const joe = { id: 3, name: 'Joe', score: 80, createdAt: '2026-01-10T11:00:00Z' }
 *
 * sortUsersByDate([ada, lin, joe]) // [joe, ada, lin]
 * sortUsersByDate([{ ...ada, createdAt: 'invalid' }]) // throws RangeError
 * ```
 *
 * Ada's noon at UTC+02:00 and Lin's 10:00 UTC are the same instant.
 * Joe's 11:00 UTC is one hour later, so he comes first.
 */
export function sortUsersByDate(users: readonly User[]): User[] {
  throw new Error('TODO: implement companion exercise')
}

// Check both functions with `node src/practice/check.mjs practice data-transformations/sortUsers`.
