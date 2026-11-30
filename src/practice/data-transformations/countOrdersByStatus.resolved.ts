// See README.md for the full contract, edge cases and focused check command.
export type OrderStatus = 'paid' | 'pending' | 'failed'
export type Order = { id: number; status: OrderStatus }

export function countOrdersByStatus(orders: readonly Order[]): Record<OrderStatus, number> {
  const counts: Record<OrderStatus, number> = { paid: 0, pending: 0, failed: 0 }
  for (const order of orders) counts[order.status] += 1
  return counts
}

export function countBy<T extends Record<K, string>, K extends PropertyKey>(
  items: readonly T[],
  key: K,
): Record<string, number> {
  const counts = new Map<string, number>()
  for (const item of items) {
    const value = item[key]
    counts.set(value, (counts.get(value) ?? 0) + 1)
  }
  return Object.fromEntries(counts)
}
