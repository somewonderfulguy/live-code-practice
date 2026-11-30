// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string }
export type Order = { id: number; userId: number; total: number }

export function findUsersWithoutOrders(users: readonly User[], orders: readonly Order[]): User[] {
  const ordered = new Set(orders.map((order) => order.userId))
  return users.filter((user) => !ordered.has(user.id))
}
