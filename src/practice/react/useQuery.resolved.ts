import { useCallback, useEffect, useRef, useState } from 'react'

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

export function useQuery<T>({ queryKey, queryFn, enabled = true }: QueryOptions<T>): QueryResult<T> {
  const latestFn = useRef(queryFn)
  useEffect(() => { latestFn.current = queryFn }, [queryFn])
  const [version, setVersion] = useState(0)
  const refetch = useCallback(() => setVersion((value) => value + 1), [])
  const [result, setResult] = useState<Omit<QueryResult<T>, 'refetch'>>({
    status: enabled ? 'loading' : 'idle', data: undefined, error: null,
  })
  useEffect(() => {
    if (!enabled) {
      setResult({ status: 'idle', data: undefined, error: null })
      return
    }
    const controller = new AbortController()
    let active = true
    setResult({ status: 'loading', data: undefined, error: null })
    // This also converts a synchronously thrown query error into a rejection.
    Promise.resolve().then(() => {
      if (active) return latestFn.current(controller.signal)
      return undefined
    }).then((data) => {
      if (active) setResult({ status: 'success', data, error: null })
    }).catch((reason: unknown) => {
      if (active) setResult({ status: 'error', data: undefined, error: reason instanceof Error ? reason : new Error(String(reason)) })
    })
    return () => {
      active = false
      controller.abort()
    }
  }, [queryKey, enabled, version])
  return { ...result, refetch }
}
