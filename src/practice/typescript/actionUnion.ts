/**
 * Optional editor exercise. Make an intersection's fields appear together
 * on hover while preserving their types. Compare `TaggedByKey['logout']`
 * with `Prettify<TaggedByKey['logout']>` once you have implemented the map.
 */
type Prettify<T> = unknown

/** Derive the type of a single dispatch argument from this map of payloads. */
export type Actions = {
  login: { username: string; password: string }
  logout: { reason: string }
  update: { id: string; data: unknown }
}

/**
 * Keep every key of `Actions` and add a `type` field to its payload. Give
 * that field the exact literal key of its own entry. Preserve every original
 * field, including the required `data` field with type `unknown`.
 *
 * @example
 * ```ts
 * type Logout = TaggedByKey['logout']
 * // { type: 'logout', reason: string }
 * type Update = TaggedByKey['update']
 * // { type: 'update', id: string, data: unknown }
 * ```
 */
export type TaggedByKey = unknown

/**
 * Collect the values of `TaggedByKey` into a discriminated union. Checking
 * `action.type` must narrow the payload to that action's fields. Adding a
 * key to `Actions` alone should give dispatch another valid argument.
 *
 * @example
 * ```ts
 * declare function dispatch(action: Action): void
 * dispatch({ type: 'logout', reason: 'timeout' }) // OK
 * dispatch({ type: 'login', reason: 'timeout' })  // Compile error
 * dispatch({ type: 'update', id: '42' })          // Compile error
 *
 * declare const action: Action
 * if (action.type === 'login') {
 *   action.username // string
 *   action.reason   // Compile error
 * }
 * ```
 */
export type Action = unknown

// Check your work with `node src/practice/check.mjs practice typescript/actionUnion`.
