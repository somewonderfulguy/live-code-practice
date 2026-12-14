export type User = { id: number; name: string; email: string }

/**
 * Return a new array containing the first user for each distinct email, in input order.
 * Compare addresses using `email.trim().toLowerCase()`. Empty and whitespace-only
 * addresses share one key, so keep the first user with a blank address too.
 * Keep the original user objects, including their email spelling and whitespace.
 * Leave the input array and its records untouched. Empty input returns `[]`.
 *
 * @example
 * ```ts
 * const ada = { id: 1, name: 'Ada', email: ' ADA@example.com ' }
 * const lin = { id: 2, name: 'Lin', email: 'lin@example.com' }
 * const guest = { id: 4, name: 'Guest', email: ' ' }
 * const users = [
 *   ada,
 *   lin,
 *   { id: 3, name: 'Ada again', email: 'ada@example.com' },
 *   guest,
 *   { id: 5, name: 'Another guest', email: '' },
 * ]
 * uniqueByEmail(users) // [ada, lin, guest]
 * ```
 *
 * @remarks
 * Aim for O(n + c) time for n users and c total email characters,
 * and O(k) extra space for k distinct normalized addresses.
 */
export function uniqueByEmail(users: readonly User[]): User[] {
  throw new Error('TODO: implement uniqueByEmail')
}

/**
 * Return a new array containing the first item for each distinct value of `item[key]`,
 * in input order. Keep the original objects and leave the input untouched.
 * Use Set equality on the property values. Strings retain their case and whitespace,
 * and a missing optional property compares equal to an explicit `undefined`.
 * Empty input returns `[]`.
 *
 * @example
 * ```ts
 * const rows = [
 *   { id: 1, team: 'Blue' },
 *   { id: 2, team: 'Blue' },
 *   { id: 3, team: 'blue' },
 * ]
 * uniqueBy(rows, 'team') // [rows[0], rows[2]]
 * uniqueBy(rows, 'id')   // [rows[0], rows[1], rows[2]]
 * ```
 */
export function uniqueBy<T extends object, K extends keyof T>(items: readonly T[], key: K): T[] {
  throw new Error('TODO: implement generic property-key deduplication')
}

// Check both functions with `node src/practice/check.mjs practice data-transformations/uniqueByEmail`.
