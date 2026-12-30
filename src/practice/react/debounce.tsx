import type { ReactElement } from 'react'

export type DebounceProps = { onSearch: (query: string) => void; delayMs?: number; initialValue?: string }

/**
 * Build a search box that debounces a callback. The input follows each
 * keystroke immediately, while the callback publishes only the latest query
 * after `delayMs` of silence.
 *
 * - In both components, render a controlled input with the visible label
 *   `Search` and an `<output>` labeled `Published query`. Start both at
 *   `initialValue` (default `''`). Default the delay to 300 ms.
 * - Skip `onSearch` on mount. When the delay expires, update the output and
 *   call `onSearch` once with the published text.
 * - Keep the debounced callback across keystrokes. Cancel pending work when
 *   replacing that callback or unmounting. Changing `onSearch` or `delayMs`
 *   may cancel a pending publication.
 *
 * @example
 * ```tsx
 * <ComponentDebounce initialValue="a" delayMs={50} onSearch={console.log} />
 * // Type "ab", then "abc" 30 ms later. The input shows "abc" immediately.
 * // The output stays at "a" until 50 ms after the last edit.
 * // It then shows "abc", and the console logs "abc" once.
 * ```
 */
export function ComponentDebounce(_props: DebounceProps): ReactElement {
  throw new Error('TODO: implement the callback-debounce component')
}

/**
 * Build the same search box using `useDebounce` on the input value. Display
 * the value returned by the hook and call `onSearch` only when that published
 * value changes. A new callback alone must never repeat a search.
 *
 * Keep the input responsive and let the hook handle delay changes and timer
 * cleanup. Unmounting before the deadline must prevent the pending search.
 *
 * @example
 * ```tsx
 * <ComponentUseDebounce delayMs={100} onSearch={console.log} />
 * // Type "re" and pause for 100 ms. The output and console show "re".
 * // Type "react" and unmount after 40 ms. There is no second log.
 * ```
 */
export function ComponentUseDebounce(_props: DebounceProps): ReactElement {
  throw new Error('TODO: implement the value-debounce component')
}

// Check both components with `node src/practice/check.mjs practice react/debounce`.
