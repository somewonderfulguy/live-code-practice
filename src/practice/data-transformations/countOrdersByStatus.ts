// See README.md for the full contract, edge cases and focused check command.
export type OrderStatus = 'paid' | 'pending' | 'failed'
export type Order = { id: number; status: OrderStatus }

export function countOrdersByStatus(orders: readonly Order[]): Record<OrderStatus, number> {
  throw new Error('TODO: implement countOrdersByStatus')
}

export function countBy<T extends Record<K, string>, K extends PropertyKey>(
  items: readonly T[],
  key: K,
): Record<string, number> {
  throw new Error('TODO: implement companion exercise')
}
