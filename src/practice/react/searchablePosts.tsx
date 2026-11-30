import type { ReactElement } from 'react'

export type Post = { id: number; title: string; body: string }
export type SearchablePostsProps = {
  searchPosts: (query: string, signal: AbortSignal) => Promise<readonly Post[]>
  delayMs?: number
}

// Build the earlier App_v1 search exercise with complete states and stale-request
// protection. The data source is injected so examples do not need a real server.
export function SearchablePosts(_props: SearchablePostsProps): ReactElement {
  throw new Error('TODO: implement SearchablePosts')
}
