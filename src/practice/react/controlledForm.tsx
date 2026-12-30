import type { ReactElement } from 'react'

export type ProfileValues = {
  name: string
  email: string
  role: 'developer' | 'lead'
  company: string
  wantsUpdates: boolean
}
export type ProfileFormProps = { onSubmit: (values: ProfileValues) => void }

/**
 * Build a controlled profile form that validates on `Save profile` and calls
 * `onSubmit` with a complete `ProfileValues` object only for valid submissions.
 *
 * - Label the inputs `Full name` and `Email`, the select `Role`, and the
 *   checkbox `Receive updates`. Start with empty strings, role `developer`
 *   and the checkbox unchecked. Show `Company` only for role `lead`.
 * - Use a form with `noValidate` and prevent navigation. Trim text before
 *   validation and submission. Require a nonblank name, an email matching
 *   `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` and a nonblank company for leads.
 * - Show a message for each invalid field. Mark it with `aria-invalid` and
 *   link it to the message via `aria-describedby`. Clear resolved errors
 *   on the next submission.
 * - A developer payload always has `company: ''`, even after switching roles.
 *   Keep the form filled after a successful save.
 * - `Reset` clears all errors and restores every default, including hidden
 *   company data, without submitting.
 *
 * @example
 * ```tsx
 * <ProfileForm onSubmit={console.log} />
 * // Enter "  Ada  " and "ada@example.com", choose lead and save.
 * // A blank Company field shows an error and nothing is logged.
 * // Enter "  Engines  " and save again. The console receives
 * // {
 * //   name: 'Ada', email: 'ada@example.com', role: 'lead',
 * //   company: 'Engines', wantsUpdates: false,
 * // }
 * ```
 */
export function ProfileForm(_props: ProfileFormProps): ReactElement {
  throw new Error('TODO: implement ProfileForm')
}

// Check your work with `node src/practice/check.mjs practice react/controlledForm`.
