export type User = { id: number; name: string }
export type Post = { id: number; user_id: number; text: string }

/**
 * Return the users who have written at least one post. A user qualifies when
 * their `user.id` matches the `user_id` of any post.
 *
 * Return a new array in the original user order, keeping the original user
 * objects. Include each matching input row once, however many posts that user
 * wrote. If two user rows share a matching ID, keep both. Leave both inputs
 * untouched and ignore posts whose author is missing from `users`.
 *
 * @example
 * ```ts
 * const users = [
 *   { id: 1, name: 'Joe' },
 *   { id: 2, name: 'Bill' },
 *   { id: 3, name: 'Stephen' },
 * ]
 * const posts = [
 *   { id: 10, user_id: 2, text: 'Hello' },
 *   { id: 11, user_id: 2, text: 'Another post' },
 *   { id: 12, user_id: 1, text: 'Hi' },
 *   { id: 13, user_id: 99, text: 'Unknown author' },
 * ]
 *
 * findUsersWithPosts(users, posts)
 * // Expected: [{ id: 1, name: 'Joe' }, { id: 2, name: 'Bill' }]
 * // Joe comes first because he appears first in users. Bill appears once
 * // despite writing two posts. Stephen has no posts, so he is left out.
 *
 * findUsersWithPosts(users, []) // []
 * findUsersWithPosts([], posts) // []
 * ```
 *
 * @remarks
 * Aim for O(u + p) time and O(p) extra space for u users and p posts.
 */
export function findUsersWithPosts(
  users: readonly User[],
  posts: readonly Post[]
): User[] {
  throw new Error('TODO: implement findUsersWithPosts')
}

// Check your work with `node src/practice/check.mjs practice data-transformations/findUsersWithPosts`.
