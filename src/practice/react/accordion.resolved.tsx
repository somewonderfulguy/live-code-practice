import { useId, useState } from 'react'
import type { ReactNode } from 'react'

export type AccordionItem = { id: string; title: string; content: ReactNode }
export type AccordionProps = {
  items: readonly AccordionItem[]
  activeId?: string | null
  defaultActiveId?: string | null
  onActiveChange?: (id: string | null) => void
}

export function Accordion({ items, activeId, defaultActiveId, onActiveChange }: AccordionProps) {
  const instanceId = useId()
  const [internalActiveId, setInternalActiveId] = useState<string | null>(defaultActiveId ?? null)
  const controlled = activeId !== undefined
  const selectedId = controlled ? activeId : internalActiveId

  function toggle(id: string) {
    const nextId = selectedId === id ? null : id
    if (!controlled) setInternalActiveId(nextId)
    onActiveChange?.(nextId)
  }

  return <div>{items.map((item) => {
    const expanded = selectedId === item.id
    const itemId = `${instanceId}-${encodeURIComponent(item.id)}`
    const triggerId = `${itemId}-trigger`
    const panelId = `${itemId}-panel`
    return <section key={item.id}>
      <h3><button
        type="button"
        id={triggerId}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => toggle(item.id)}
      >{item.title}</button></h3>
      <div id={panelId} role="region" aria-labelledby={triggerId} hidden={!expanded}>
        {item.content}
      </div>
    </section>
  })}</div>
}
