// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string }
export type Profile = { userId: number; city: string }
export type Order = { id: number; userId: number; total: number; status: 'paid' | 'failed' }
export type UserDetails = User & { profile: Profile | null; orders: Order[]; totalPaid: number }

export function buildUserDetails(
  users: readonly User[],
  profiles: readonly Profile[],
  orders: readonly Order[],
): UserDetails[] {
  const profilesByUser = new Map(profiles.map((profile) => [profile.userId, profile]))
  const ordersByUser = new Map<number, { orders: Order[]; totalPaid: number }>()
  for (const order of orders) {
    const group = ordersByUser.get(order.userId) ?? { orders: [], totalPaid: 0 }
    group.orders.push(order)
    if (order.status === 'paid') group.totalPaid += order.total
    ordersByUser.set(order.userId, group)
  }
  return users.map((user) => {
    const profile = profilesByUser.get(user.id)
    const group = ordersByUser.get(user.id)
    return {
      ...user,
      profile: profile === undefined ? null : { ...profile },
      orders: group?.orders.map((order) => ({ ...order })) ?? [],
      totalPaid: group?.totalPaid ?? 0,
    }
  })
}
