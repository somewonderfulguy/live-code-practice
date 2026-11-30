// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string }
export type Order = { id: number; userId: number; total: number }

export function findUsersWithoutOrders(users: readonly User[], orders: readonly Order[]): User[] {
  throw new Error('TODO: implement findUsersWithoutOrders')
}
