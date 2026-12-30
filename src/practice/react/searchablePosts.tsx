import type { ReactElement } from 'react'

export type Post = { id: number; title: string; body: string }
export type SearchablePostsProps = {
  searchPosts: (query: string, signal: AbortSignal) => Promise<readonly Post[]>
  delayMs?: number
}

/**
 * Build a post search interface using the supplied `searchPosts(query, signal)`.
 * You can combine your `useDebounce` and `useQuery` hooks here.
 *
 * - Render a controlled input labeled `Search posts`. Fetch the empty query
 *   on mount. Show edits immediately, but wait for `delayMs` of silence
 *   (default 250 ms) before requesting the latest text.
 * - Keep the previous results visible if you like during the wait. When a
 *   request starts, show `Loading posts…` with `role="status"`.
 * - On success, render a `<ul>` with each post's title and body. For an empty
 *   result, show `No posts found.` with `role="status"`.
 * - On failure, show the error message with `role="alert"` and a `Retry`
 *   button. Retry the same committed query and clear the error on success.
 * - Abort any request a new search replaces. Ignore late successes and
 *   failures even when the data source ignores its signal. Cancel the timer
 *   and abort the active request on unmount.
 *
 * @example
 * ```tsx
 * const posts = [{ id: 1, title: 'React', body: 'Working with effects' }]
 * const search: SearchablePostsProps['searchPosts'] = async query =>
 *   posts.filter(post => post.title.includes(query))
 *
 * const view = <SearchablePosts searchPosts={search} delayMs={50} />
 * // The initial query returns the React post.
 * // Type "Vue" and pause for 50 ms. The next result shows "No posts found."
 * ```
 *
 * @remarks
 * Try a slow data source that ignores cancellation. Start a search for "Ada",
 * then one for "Lin". If "Lin" finishes first, a late response for "Ada"
 * must leave Lin's results on screen.
 *
 * Rendering n matching posts takes O(n) work and list output.
 */
export function SearchablePosts(_props: SearchablePostsProps): ReactElement {
  throw new Error('TODO: implement SearchablePosts')
}

// Check your work with `node src/practice/check.mjs practice react/searchablePosts`.
