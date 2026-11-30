import type { ReactElement } from 'react'

export type DebounceProps = { onSearch: (query: string) => void; delayMs?: number; initialValue?: string }

// Both variants keep a controlled Search input immediate and publish only the
// latest value after the delay. Do not call onSearch just for the initial mount.
export function ComponentDebounce(_props: DebounceProps): ReactElement {
  throw new Error('TODO: implement the callback-debounce component')
}
export function ComponentUseDebounce(_props: DebounceProps): ReactElement {
  throw new Error('TODO: implement the value-debounce component')
}
