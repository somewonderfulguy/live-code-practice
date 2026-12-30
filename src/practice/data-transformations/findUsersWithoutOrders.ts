export type User = { id: number; name: string }
export type Order = { id: number; userId: number; total: number }

/**
 * Return the users who have never placed an order. A single order with
 * `order.userId === user.id` rules out every user row with that ID.
 *
 * - Ignore orders for unknown users. The order total has no effect.
 * - Keep users without orders in their original order, including repeated
 *   rows. Return a fresh array of the original objects. Leave both inputs
 *   untouched.
 * - With no orders, keep every user. With no users, return `[]`.
 *
 * @example
 * ```ts
 * const users = [
 *   { id: 1, name: 'Ada' },
 *   { id: 2, name: 'Lin' },
 *   { id: 3, name: 'Max' },
 * ]
 * const orders = [
 *   { id: 10, userId: 2, total: 0 },
 *   { id: 11, userId: 2, total: 25 },
 *   { id: 12, userId: 99, total: 80 },
 * ]
 *
 * const result = findUsersWithoutOrders(users, orders)
 * result.map(user => user.id) // [1, 3]
 * result[0] === users[0]      // true
 * ```
 *
 * @remarks
 * Aim for O(u + o) time and O(o) extra space plus the result for u users
 * and o orders.
 */
export function findUsersWithoutOrders(users: readonly User[], orders: readonly Order[]): User[] {
  throw new Error('TODO: implement findUsersWithoutOrders')
}

// Check your work with `node src/practice/check.mjs practice data-transformations/findUsersWithoutOrders`.
