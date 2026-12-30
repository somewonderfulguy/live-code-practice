export type OrderStatus = 'paid' | 'pending' | 'failed'
export type Order = { id: number; status: OrderStatus }

/**
 * Count the orders in each status. Always return all three keys, with zero
 * for any status that never appears. Count repeated IDs as separate rows.
 * Leave the array and its records untouched.
 *
 * @example
 * ```ts
 * countOrdersByStatus([
 *   { id: 1, status: 'paid' },
 *   { id: 1, status: 'paid' },
 *   { id: 2, status: 'failed' },
 * ])
 * // { paid: 2, pending: 0, failed: 1 }
 * countOrdersByStatus([]) // { paid: 0, pending: 0, failed: 0 }
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(1) space.
 */
export function countOrdersByStatus(orders: readonly Order[]): Record<OrderStatus, number> {
  throw new Error('TODO: implement countOrdersByStatus')
}

/**
 * Count how often each string value appears at `item[key]`. Include only
 * values you encounter. Leave the records unchanged.
 *
 * Return a plain object with its usual prototype. Even `'__proto__'` and
 * `'constructor'` must be own properties with numeric counts.
 *
 * @example
 * ```ts
 * const orders = [{ status: 'paid' }, { status: 'failed' }, { status: 'paid' }]
 * countBy(orders, 'status') // { paid: 2, failed: 1 }
 * countBy([], 'status')     // {}
 *
 * const counts = countBy([{ name: '__proto__' }], 'name')
 * Object.hasOwn(counts, '__proto__') // true
 * counts['__proto__']               // 1
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(k) result space for k distinct values.
 */
export function countBy<T extends Record<K, string>, K extends PropertyKey>(
  items: readonly T[],
  key: K,
): Record<string, number> {
  throw new Error('TODO: implement companion exercise')
}

// Check both functions with `node src/practice/check.mjs practice data-transformations/countOrdersByStatus`.
