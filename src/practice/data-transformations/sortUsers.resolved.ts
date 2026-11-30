// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string; score: number; createdAt: string }

export function sortUsers(users: readonly User[]): User[] {
  return [...users].sort((a, b) => {
    if (a.score !== b.score) return b.score - a.score
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0
  })
}

export function sortUsersByDate(users: readonly User[]): User[] {
  return users
    .map((user) => {
      const time = Date.parse(user.createdAt)
      if (!Number.isFinite(time)) throw new RangeError('Invalid createdAt')
      return { user, time }
    })
    .sort((a, b) => b.time - a.time)
    .map(({ user }) => user)
}
