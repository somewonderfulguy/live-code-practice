// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string; email: string }

export function uniqueByEmail(users: readonly User[]): User[] {
  const seen = new Set<string>()
  return users.filter((user) => {
    const key = user.email.trim().toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function uniqueBy<T extends object, K extends keyof T>(items: readonly T[], key: K): T[] {
  const seen = new Set<T[K]>()
  return items.filter((item) => {
    const value = item[key]
    if (seen.has(value)) return false
    seen.add(value)
    return true
  })
}
