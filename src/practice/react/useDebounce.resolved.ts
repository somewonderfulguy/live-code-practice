import { useEffect, useState } from 'react'

export function useDebounce<T>(value: T, delayMs = 300): T {
  if (!Number.isFinite(delayMs) || delayMs < 0) throw new RangeError('delayMs must be finite and nonnegative')
  const [debounced, setDebounced] = useState<T>(() => value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(() => value), delayMs)
    return () => clearTimeout(timer)
  }, [value, delayMs])
  return debounced
}
