/**
 * Practice: literal inference, as const, satisfies and template-literal types.
 * Read README.md before opening literals.resolved.ts.
 * Replace the broad annotations/unknown aliases with precisely inferred types.
 */

// TODO: preserve the exact keys and make the values readonly string literals.
export const STATUS: Record<string, string> = {
  Idle: 'idle',
  Loading: 'loading',
  Success: 'success',
  Error: 'error'
}

// TODO: derive this union from STATUS rather than spelling it out again.
export type Status = unknown

export type Route = {
  path: `/${string}`
  method: 'GET' | 'POST'
  requiresAuth: boolean
}

// TODO: Make TypeScript check that each entry matches Route (for example,
// method: 'DELETE' should fail). It should know the only keys are 'home' and
// 'profile' and remember each field's exact value, such as 'GET' for
// routes.home.method. Make the entries and their fields readonly.
export const routes: Record<string, Route> = {
  home: { path: '/', method: 'GET', requiresAuth: false },
  profile: { path: '/profile', method: 'GET', requiresAuth: true }
}

// TODO: derive onIdle | onLoading | onSuccess | onError from Status.
export type EventName = unknown
