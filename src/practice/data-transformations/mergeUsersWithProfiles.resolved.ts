// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string; email: string }
export type Profile = { userId: number; city: string; isActive: boolean }
export type UserWithProfile = User & { profile: Profile | null }

export function mergeUsersWithProfiles(
  users: readonly User[],
  profiles: readonly Profile[],
): UserWithProfile[] {
  const byUser = new Map(profiles.map((profile) => [profile.userId, profile]))
  return users.map((user) => {
    const profile = byUser.get(user.id)
    return { ...user, profile: profile === undefined ? null : { ...profile } }
  })
}
