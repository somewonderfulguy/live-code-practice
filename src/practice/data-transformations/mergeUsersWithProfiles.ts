export type User = { id: number; name: string; email: string }
export type Profile = { userId: number; city: string; isActive: boolean }
export type UserWithProfile = User & { profile: Profile | null }

/**
 * Return one row for every entry in `users`, in the same order. Copy the user's
 * fields and add a nested `profile`. If two users share an ID, keep both rows.
 *
 * - A profile matches when `profile.userId === user.id`. If several match,
 *   use the last one in the `profiles` array.
 * - Give a user with no match `profile: null`. An empty `profiles` array gives
 *   every user `profile: null`. Ignore profiles with no user. Empty `users` returns `[]`.
 * - Create a new result array and a new row for each user. Each row gets its
 *   own copy of the matching profile. Leave the input arrays and records untouched.
 *
 * @example
 * ```ts
 * const users = [
 *   { id: 1, name: 'Ada', email: 'ada@example.com' },
 *   { id: 2, name: 'Lin', email: 'lin@example.com' },
 * ]
 * const profiles = [
 *   { userId: 1, city: 'Lviv', isActive: true },
 *   { userId: 99, city: 'Odesa', isActive: true },
 *   { userId: 1, city: 'Kyiv', isActive: false },
 * ]
 *
 * const result = mergeUsersWithProfiles(users, profiles)
 * // Expected value of result:
 * // [
 * //   { id: 1, name: 'Ada', email: 'ada@example.com',
 * //     profile: { userId: 1, city: 'Kyiv', isActive: false } },
 * //   { id: 2, name: 'Lin', email: 'lin@example.com', profile: null },
 * // ]
 * ```
 *
 * @remarks
 * Aim for O(u + p) time and O(p) extra space plus the O(u) result,
 * where u is the number of users and p is the number of profiles.
 */
export function mergeUsersWithProfiles(
  users: readonly User[],
  profiles: readonly Profile[],
): UserWithProfile[] {
  throw new Error('TODO: implement mergeUsersWithProfiles')
}

// Check your work with `node src/practice/check.mjs practice data-transformations/mergeUsersWithProfiles`.
