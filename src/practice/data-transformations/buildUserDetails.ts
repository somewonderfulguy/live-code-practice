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
  throw new Error('TODO: implement buildUserDetails')
}
