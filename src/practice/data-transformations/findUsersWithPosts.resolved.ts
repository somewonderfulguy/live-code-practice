// See README.md for the full contract, edge cases and focused check command.
export type User = { id: number; name: string }
export type Post = { id: number; user_id: number; text: string }

export function findUsersWithPosts(users: readonly User[], posts: readonly Post[]): User[] {
  const authors = new Set(posts.map((post) => post.user_id))
  return users.filter((user) => authors.has(user.id))
}
