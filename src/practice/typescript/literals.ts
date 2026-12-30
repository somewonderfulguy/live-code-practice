/**
 * Keep the runtime values below and replace the broad annotations so
 * TypeScript remembers the exact keys and readonly literal values. Practise
 * `as const` here. Readonly applies at compile time without freezing the object.
 *
 * @example
 * ```ts
 * type StatusKey = keyof typeof STATUS
 * // 'Idle' | 'Loading' | 'Success' | 'Error'
 * const initial = STATUS.Idle // Literal type 'idle'
 * STATUS.Idle = 'idle'        // Compile error even with the same value
 * ```
 */
export const STATUS: Record<string, string> = {
  Idle: 'idle',
  Loading: 'loading',
  Success: 'success',
  Error: 'error'
}

/**
 * Derive the union of values from `STATUS`. Adding an entry to the object
 * should automatically extend the union.
 *
 * @example
 * ```ts
 * const status: Status = 'success' // OK
 * const wrong: Status = 'Success'  // Compile error
 * ```
 */
export type Status = unknown

/** A route needs a slash-prefixed path, a supported method and an auth flag. */
export type Route = {
  path: `/${string}`
  method: 'GET' | 'POST'
  requiresAuth: boolean
}

/**
 * Keep both routes and use `satisfies` to check each entry against `Route`.
 * Reject invalid paths such as `'profile'` and methods such as `'DELETE'`.
 * Preserve the exact keys and field values. Make entries and fields readonly.
 *
 * @example
 * ```ts
 * type RouteKey = keyof typeof routes       // 'home' | 'profile'
 * const home = routes.home.path            // Literal type '/'
 * const verb = routes.home.method          // Literal type 'GET'
 * const auth = routes.profile.requiresAuth // Literal type true
 * routes.settings                          // Compile error
 * routes.home.path = '/'                   // Compile error
 * ```
 */
export const routes: Record<string, Route> = {
  home: { path: '/', method: 'GET', requiresAuth: false },
  profile: { path: '/profile', method: 'GET', requiresAuth: true }
}

/**
 * Derive a template literal union from `Status`. Prefix each capitalized
 * status with `on` to get `'onIdle' | 'onLoading' | 'onSuccess' | 'onError'`.
 *
 * @example
 * ```ts
 * const event: EventName = 'onSuccess' // OK
 * const typo: EventName = 'onsuccess'  // Compile error
 * ```
 */
export type EventName = unknown

// Check your work with `node src/practice/check.mjs practice typescript/literals`.
