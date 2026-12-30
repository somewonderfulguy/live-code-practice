// Replace the type
export type Cancelable = any

/**
 * Return a wrapper that runs `fn` once after `wait` milliseconds of silence.
 * Each call replaces the pending call and starts the full delay again.
 *
 * - Return `void` immediately. Pass the latest call's arguments and `this`
 *   to `fn` when the timer fires. Even the default wait of 0 uses a timer.
 * - Attach `cancel()` to discard pending work. Repeated cancellation is safe,
 *   and the next call can schedule work as usual.
 * - Once a timer fires, it is no longer pending. Let callback errors propagate
 *   from the scheduled execution.
 *
 * @throws RangeError when creating the wrapper with a negative or non-finite wait.
 *
 * @example
 * ```ts
 * const queries: string[] = []
 * const search = debounce((query: string) => queries.push(query), 10)
 *
 * search('re')
 * search('react') // Replace the pending 're'
 * queries         // []
 * await new Promise(resolve => setTimeout(resolve, 15))
 * queries         // ['react']
 *
 * search('redux')
 * search.cancel()
 * await new Promise(resolve => setTimeout(resolve, 15))
 * queries         // ['react']
 * ```
 *
 * @remarks
 * Aim for O(1) work per call, keeping only one timer and the latest call's data.
 */
export function debounce(someArgs) {
  throw new Error('TODO: implement debounce')
}

// Check your work with `node src/practice/check.mjs practice utilities/debounce`.
