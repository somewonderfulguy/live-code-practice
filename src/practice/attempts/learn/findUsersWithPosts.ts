import test from 'node:test'
import assert from 'node:assert'

type User = { id: number; name: string }
type Post = { id: number; user_id: number; text: string }

const users: User[] = [
  { id: 1, name: 'Joe' },
  { id: 2, name: 'Bill' },
  { id: 3, name: 'Stephen' }
]

const posts: Post[] = [
  { id: 1, user_id: 1, text: '...' },
  { id: 2, user_id: 1, text: '...' },
  { id: 3, user_id: 2, text: '...' }
]

/**
 * Using the `users` and `posts` arrays above, return the users who have written
 * at least one post. A post belongs to a user when `post.user_id === user.id`.
 *
 * Return a new array in `users` order and keep the original user objects.
 * Keep each matching user row once, even if that user wrote several posts.
 * If two user rows share a matching ID, keep both. Ignore posts whose author
 * is missing. If either array is empty, return `[]`. Leave both inputs untouched.
 *
 * @example
 * ```ts
 * const result = findUsersWithPosts()
 * // Expected with the arrays above (Joe has two posts, Bill one, Stephen none).
 * // [{ id: 1, name: 'Joe' }, { id: 2, name: 'Bill' }]
 * ```
 *
 * @remarks
 * Aim for O(u + p) time for u users and p posts, with O(p) extra space.
 */
function findUsersWithPosts(): User[] {
  const usersWithPosts = new Set(posts.map((post) => post.user_id))
  return users.filter((user) => usersWithPosts.has(user.id))
}

test('Expected output', () => {
  const result = findUsersWithPosts()
  const expected = [
    { id: 1, name: 'Joe' },
    { id: 2, name: 'Bill' }
  ]
  assert.deepStrictEqual(result, expected)
})

// Run the example test with `node --test src/practice/attempts/learn/findUsersWithPosts.ts`.
