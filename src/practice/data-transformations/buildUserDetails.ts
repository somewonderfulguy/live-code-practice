export type User = { id: number; name: string }
export type Profile = { userId: number; city: string }
export type Order = { id: number; userId: number; total: number; status: 'paid' | 'failed' }
export type UserDetails = User & { profile: Profile | null; orders: Order[]; totalPaid: number }

/**
 * Return one new row per input user, in the same order, including repeated user IDs.
 * Keep each user's fields. Match `profile.userId` and `order.userId` to `user.id`.
 *
 * - `profile` is the last matching profile in input order, or `null` if none match.
 * - `orders` contains every matching order in input order, including failed orders
 *   and orders with duplicate IDs. A user with no orders gets an empty array.
 * - `totalPaid` sums only the orders whose status is `'paid'`. Include zero and
 *   negative amounts. The total is zero when there are no paid orders.
 *
 * Ignore profiles and orders whose user ID is absent from `users`. An empty
 * `users` array produces `[]`. Leave all inputs untouched. Give each row its
 * own profile copy (when present), order array, and copies of its order objects.
 *
 * @example
 * ```ts
 * const users = [{ id: 1, name: 'Ada' }, { id: 2, name: 'Lin' }]
 * const profiles = [{ userId: 1, city: 'Lviv' }, { userId: 1, city: 'Kyiv' }]
 * const orders: Order[] = [
 *   { id: 10, userId: 1, total: 80, status: 'paid' },
 *   { id: 10, userId: 1, total: 20, status: 'failed' },
 * ]
 *
 * const details = buildUserDetails(users, profiles, orders)
 * // details should equal the following array.
 * // [
 * //   {
 * //     id: 1, name: 'Ada', profile: { userId: 1, city: 'Kyiv' },
 * //     orders: [
 * //       { id: 10, userId: 1, total: 80, status: 'paid' },
 * //       { id: 10, userId: 1, total: 20, status: 'failed' },
 * //     ],
 * //     totalPaid: 80,
 * //   },
 * //   { id: 2, name: 'Lin', profile: null, orders: [], totalPaid: 0 },
 * // ]
 * ```
 *
 * @remarks
 * Aim for time and storage proportional to the three input sizes plus the number
 * of order copies in the output. Repeated user IDs can require multiple copies.
 */
export function buildUserDetails(
  users: readonly User[],
  profiles: readonly Profile[],
  orders: readonly Order[],
): UserDetails[] {
  throw new Error('TODO: implement buildUserDetails')
}

// Check your work with `node src/practice/check.mjs practice data-transformations/buildUserDetails`.
