// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string; email: string }
export type Profile = { userId: number; city: string; isActive: boolean }
export type UserWithProfile = User & { profile: Profile | null }

export function mergeUsersWithProfiles(
  users: readonly User[],
  profiles: readonly Profile[],
): UserWithProfile[] {
  throw new Error('TODO: implement mergeUsersWithProfiles')
}
