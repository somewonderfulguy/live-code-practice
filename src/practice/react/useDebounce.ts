/**
 * Return the initial value immediately. On later renders, keep returning the
 * last published value until the latest value has stayed unchanged for the
 * full delay. The default delay is 300 ms.
 *
 * - Cancel the pending timer whenever the value or delay changes. Start the
 *   full delay again and clean up any remaining timer on unmount.
 * - A zero delay still publishes on a timer. Compare objects by identity.
 * - Accept any T, including a function. Store and return that function without
 *   calling it as a React state initializer or updater.
 *
 * @throws RangeError for a negative, infinite or NaN delay.
 *
 * @example
 * ```tsx
 * function Preview({ query }: { query: string }) {
 *   const published = useDebounce(query, 100)
 *   return <output>{published}</output>
 * }
 * //   0 ms   Mount with "a". The output shows "a".
 * //  20 ms   Change to "ab". The output still shows "a".
 * //  90 ms   Change to "abc". Cancel the update due at 120 ms.
 * // 190 ms   The output changes directly to "abc".
 * ```
 *
 * @remarks
 * Keep O(1) extra state and at most one pending timer per hook instance.
 */
export function useDebounce<T>(_value: T, _delayMs = 300): T {
  throw new Error('TODO: implement useDebounce')
}

// Check your work with `node src/practice/check.mjs practice react/useDebounce`.
