import { useId, useState } from 'react'

export type ProfileValues = {
  name: string
  email: string
  role: 'developer' | 'lead'
  company: string
  wantsUpdates: boolean
}
export type ProfileFormProps = { onSubmit: (values: ProfileValues) => void }

type FieldErrors = Partial<Record<'name' | 'email' | 'company', string>>

const emptyProfile = (): ProfileValues => ({
  name: '', email: '', role: 'developer', company: '', wantsUpdates: false,
})

export function ProfileForm({ onSubmit }: ProfileFormProps) {
  const prefix = useId()
  const [values, setValues] = useState<ProfileValues>(emptyProfile)
  const [errors, setErrors] = useState<FieldErrors>({})
  const id = (field: string) => `${prefix}-${field}`

  return <form noValidate onSubmit={(event) => {
    event.preventDefault()
    const payload: ProfileValues = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.role === 'lead' ? values.company.trim() : '',
    }
    const nextErrors: FieldErrors = {}
    if (!payload.name) nextErrors.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) nextErrors.email = 'Enter a valid email address.'
    if (payload.role === 'lead' && !payload.company) nextErrors.company = 'Enter your company.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) onSubmit(payload)
  }} onReset={(event) => {
    event.preventDefault()
    setValues(emptyProfile())
    setErrors({})
  }}>
    <div>
      <label htmlFor={id('name')}>Full name</label>
      <input id={id('name')} name="name" value={values.name}
        onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
        aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? id('name-error') : undefined} />
      {errors.name && <p id={id('name-error')} role="alert">{errors.name}</p>}
    </div>
    <div>
      <label htmlFor={id('email')}>Email</label>
      <input id={id('email')} name="email" type="email" value={values.email}
        onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
        aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? id('email-error') : undefined} />
      {errors.email && <p id={id('email-error')} role="alert">{errors.email}</p>}
    </div>
    <div>
      <label htmlFor={id('role')}>Role</label>
      <select id={id('role')} name="role" value={values.role}
        onChange={(event) => {
          const role = event.target.value === 'lead' ? 'lead' : 'developer'
          setValues((current) => ({ ...current, role }))
        }}>
        <option value="developer">Developer</option>
        <option value="lead">Lead</option>
      </select>
    </div>
    {values.role === 'lead' && <div>
      <label htmlFor={id('company')}>Company</label>
      <input id={id('company')} name="company" value={values.company}
        onChange={(event) => setValues((current) => ({ ...current, company: event.target.value }))}
        aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? id('company-error') : undefined} />
      {errors.company && <p id={id('company-error')} role="alert">{errors.company}</p>}
    </div>}
    <label htmlFor={id('updates')}>
      <input id={id('updates')} name="wantsUpdates" type="checkbox" checked={values.wantsUpdates}
        onChange={(event) => setValues((current) => ({ ...current, wantsUpdates: event.target.checked }))} />
      Receive updates
    </label>
    <button type="submit">Save profile</button>
    <button type="reset">Reset</button>
  </form>
}
