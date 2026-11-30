// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string; score: number; createdAt: string }

export function sortUsers(users: readonly User[]): User[] {
  throw new Error('TODO: implement sortUsers')
}

export function sortUsersByDate(users: readonly User[]): User[] {
  throw new Error('TODO: implement companion exercise')
}
