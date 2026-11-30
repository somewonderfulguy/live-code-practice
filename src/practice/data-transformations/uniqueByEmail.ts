// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string; email: string }

export function uniqueByEmail(users: readonly User[]): User[] {
  throw new Error('TODO: implement uniqueByEmail')
}

export function uniqueBy<T extends object, K extends keyof T>(items: readonly T[], key: K): T[] {
  throw new Error('TODO: implement generic property-key deduplication')
}
