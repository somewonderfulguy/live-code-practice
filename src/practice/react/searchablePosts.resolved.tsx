import { useState } from 'react'
import { useDebounce } from './useDebounce.resolved.js'
import { useQuery } from './useQuery.resolved.js'

export type Post = { id: number; title: string; body: string }
export type SearchablePostsProps = {
  searchPosts: (query: string, signal: AbortSignal) => Promise<readonly Post[]>
  delayMs?: number
}

export function SearchablePosts({ searchPosts, delayMs = 250 }: SearchablePostsProps) {
  const [query, setQuery] = useState('')
  const committedQuery = useDebounce(query, delayMs)
  const result = useQuery({ queryKey: committedQuery, queryFn: (signal) => searchPosts(committedQuery, signal) })
  return <section>
    <label>Search posts <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    {result.status === 'loading' && <p role="status">Loading posts…</p>}
    {result.status === 'error' && <div>
      <p role="alert">{result.error?.message}</p>
      <button type="button" onClick={result.refetch}>Retry</button>
    </div>}
    {result.status === 'success' && (result.data?.length
      ? <ul aria-label="Posts">{result.data.map((post) => <li key={post.id}><h3>{post.title}</h3><p>{post.body}</p></li>)}</ul>
      : <p role="status">No posts found.</p>)}
  </section>
}
