import type { ReactElement, ReactNode } from 'react'

export type AccordionItem = { id: string; title: string; content: ReactNode }
export type AccordionProps = {
  items: readonly AccordionItem[]
  activeId?: string | null
  defaultActiveId?: string | null
  onActiveChange?: (id: string | null) => void
}

// First implement one open panel with native buttons and linked ARIA attributes.
// Then support parent-controlled state and preserve item identity when reordered.
// See README.md for the complete contract; item IDs must be unique and stable.
export function Accordion(_props: AccordionProps): ReactElement {
  throw new Error('TODO: implement Accordion')
}
