import type { ReactElement, ReactNode } from 'react'

export type AccordionItem = { id: string; title: string; content: ReactNode }
export type AccordionProps = {
  items: readonly AccordionItem[]
  activeId?: string | null
  defaultActiveId?: string | null
  onActiveChange?: (id: string | null) => void
}

/**
 * Build an accordion that shows at most one panel at a time. Clicking a
 * closed title opens it and closes any previous panel. Clicking the open
 * title closes it. Accept any React node as panel content.
 *
 * - When `activeId` is undefined, manage the open ID locally. Use
 *   `defaultActiveId` on mount only, starting closed if omitted.
 * - When `activeId` is supplied, the parent owns the selection. A click
 *   requests a change. Wait for a new prop before changing the open panel,
 *   even if the parent supplied no callback.
 * - In either mode, each user toggle calls the optional `onActiveChange`
 *   with the next ID or `null`. Mounts and prop changes never trigger it.
 *   A null or unknown selection leaves all panels closed.
 * - Put each title in a native `<button type="button">` inside an `<h3>`.
 *   Set `aria-expanded` and point `aria-controls` to its panel. Give that
 *   panel `role="region"` and `aria-labelledby` pointing back to the button.
 *   Keep collapsed panels mounted with `hidden`.
 * - Items have unique IDs. Keep selection and DOM IDs stable on reorder,
 *   and make DOM IDs unique across multiple accordions on the same page.
 *
 * @example
 * ```tsx
 * const items = [
 *   { id: 'a', title: 'About', content: <strong>Welcome</strong> },
 *   { id: 'b', title: 'Help', content: 'Contact us' },
 * ]
 * const view = <Accordion items={items} defaultActiveId="a" onActiveChange={console.log} />
 * // About starts open. Click Help twice to log 'b', then null.
 * // With activeId="a" instead, a click logs 'b' and About stays open
 * // until the parent updates activeId.
 * ```
 *
 * @remarks
 * Aim for O(n) render work and O(1) local selection state.
 */
export function Accordion(_props: AccordionProps): ReactElement {
  throw new Error('TODO: implement Accordion')
}

// Check your work with `node src/practice/check.mjs practice react/accordion`.
