import { useEffect, useMemo, useRef, useState } from 'react'
import { debounce } from '../utilities/debounce.resolved.js'
import { useDebounce } from './useDebounce.resolved.js'

export type DebounceProps = { onSearch: (query: string) => void; delayMs?: number; initialValue?: string }

export function ComponentDebounce({ onSearch, delayMs = 300, initialValue = '' }: DebounceProps) {
  const [value, setValue] = useState(initialValue)
  const [published, setPublished] = useState(initialValue)
  const publish = useMemo(() => debounce((query: string) => {
    setPublished(query)
    onSearch(query)
  }, delayMs), [onSearch, delayMs])
  useEffect(() => () => publish.cancel(), [publish])
  return <section>
    <label>Search <input value={value} onChange={(event) => {
      setValue(event.target.value)
      publish(event.target.value)
    }} /></label>
    <output aria-label="Published query">{published}</output>
  </section>
}

export function ComponentUseDebounce({ onSearch, delayMs = 300, initialValue = '' }: DebounceProps) {
  const [value, setValue] = useState(initialValue)
  const debounced = useDebounce(value, delayMs)
  const previous = useRef(initialValue)
  useEffect(() => {
    if (!Object.is(previous.current, debounced)) {
      previous.current = debounced
      onSearch(debounced)
    }
  }, [debounced, onSearch])
  return <section>
    <label>Search <input value={value} onChange={(event) => setValue(event.target.value)} /></label>
    <output aria-label="Published query">{debounced}</output>
  </section>
}
