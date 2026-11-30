// A small request-lifecycle hook, not a cache library. See README.md for the contract.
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
export function useQuery<T>(_options: QueryOptions<T>): QueryResult<T> {
  throw new Error('TODO: implement useQuery')
}
