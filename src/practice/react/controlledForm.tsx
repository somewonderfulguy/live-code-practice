import type { ReactElement } from 'react'

export type ProfileValues = {
  name: string
  email: string
  role: 'developer' | 'lead'
  company: string
  wantsUpdates: boolean
}
export type ProfileFormProps = { onSubmit: (values: ProfileValues) => void }

// First build the controlled fields and submit payload. Then add conditional
// company validation, accessible field errors and a complete reset.
export function ProfileForm(_props: ProfileFormProps): ReactElement {
  throw new Error('TODO: implement ProfileForm')
}
