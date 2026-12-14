export type QueryOptions<T> = {
  queryKey: string
  queryFn: (signal: AbortSignal) => Promise<T>
  enabled?: boolean
}
export type QueryResult<T> = {
  status: 'idle' | 'loading' | 'success' | 'error'
  data: T | undefined
  error: Error | null
  refetch: () => void
}

/**
 * Implement a React hook that tracks one asynchronous request per hook instance.
 * The caller includes every input that identifies the requested data in `queryKey`.
 * Shared caching, automatic retries, deduplication, pagination, and compatibility
 * with query libraries are outside the scope of this exercise.
 * Check your implementation with `node src/practice/check.mjs practice react/useQuery`.
 *
 * - `enabled` defaults to true. Start a request on an enabled mount, when the
 *   key changes while enabled, when enabled switches to true, or on `refetch()`.
 *   Use the latest `queryFn` and pass it a fresh AbortSignal each time.
 * - Keep the same `refetch` function across renders. It requests the current key.
 *   A new inline `queryFn` on its own never triggers a request.
 * - Abort the previous request when replacing it, disabling the hook, or
 *   unmounting. Ignore late successes and failures even if `queryFn` ignores
 *   its signal. This also applies during React StrictMode's setup/cleanup cycle.
 * - Treat a synchronous throw just like a rejected promise. Keep an Error as
 *   supplied and wrap any other reason in `new Error(String(reason))`.
 *
 * @example
 * Inside a component, suppose `loadUnreadCount(userId, signal)` returns a
 * `Promise<number>` and `userId` is initially "ada".
 *
 * ```ts
 * const result = useQuery({
 *   queryKey: `unread:${userId}`,
 *   queryFn: signal => loadUnreadCount(userId, signal),
 *   enabled: signedIn,
 * })
 *
 * // Read each row as [result.status, result.data, result.error].
 * // Mount signed out           -> ['idle', undefined, null]
 * // Sign in and start loading  -> ['loading', undefined, null]
 * // Ada's request resolves 0   -> ['success', 0, null]
 * // Call result.refetch()      -> ['loading', undefined, null]
 * // Retry rejects "offline"    -> ['error', undefined, Error('offline')]
 * ```
 *
 * Mounting while signed in starts in `loading`. While signed out, even
 * `refetch()` makes no request. If the key changes from "unread:ada" to
 * "unread:lin" while Ada's request is pending, abort Ada's request. If Ada's
 * reply arrives while Lin's request is pending, the result is still
 * `['loading', undefined, null]`.
 */
export function useQuery<T>(_options: QueryOptions<T>): QueryResult<T> {
  throw new Error('TODO: implement useQuery')
}
