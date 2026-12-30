/** Validate unknown input against this shape, then model a request's states. */
export type User = {
  id: number
  name: string
  email?: string
}

/**
 * Check an unknown value at runtime. Change the return annotation to a type
 * predicate so a successful check narrows the original value to `User`.
 *
 * - Accept non-array objects with a finite numeric `id` and a string `name`.
 *   Negative or fractional IDs, empty names and extra fields are allowed.
 * - Accept missing `email`. If the key exists, its value must be a string.
 * - Return `false` for null, primitives, arrays and invalid records.
 *
 * @example
 * ```ts
 * const input: unknown = { id: 7, name: 'Ada', active: true }
 * if (isUser(input)) {
 *   input.name  // 'Ada' with type string
 *   input.email // undefined with type string | undefined
 * }
 * isUser({ id: -0.5, name: '' })                   // true
 * isUser({ id: NaN, name: 'Ada' })                  // false
 * isUser({ id: 7, name: 'Ada', email: undefined })  // false
 * ```
 */
export function isUser(_value: unknown): boolean {
  throw new Error('TODO: implement isUser')
}

/**
 * Apply the same validation as `isUser`. Return the original object with
 * return type `User`, preserving identity and extra fields.
 *
 * @throws Error if the input fails validation.
 *
 * @example
 * ```ts
 * const ada = { id: 1, name: 'Ada' }
 * parseUser(ada) === ada // true
 * parseUser({ id: 1 })   // Throws Error because name is missing
 * ```
 */
export function parseUser(_value: unknown): unknown {
  throw new Error('TODO: implement parseUser')
}

/**
 * Model four cases as a discriminated union keyed by `status`. The `idle`
 * and `loading` cases contain just the status. Only `success` requires and
 * exposes `data: T`. Only `error` requires and exposes `error: string`.
 *
 * @example
 * ```ts
 * type Count = RequestState<number>
 * const ok: Count = { status: 'success', data: 0 }
 * const bad: Count = { status: 'success' }                   // Compile error
 * const idle: Count = { status: 'idle', error: 'Offline' }   // Compile error
 * ```
 */
export type RequestState<T> = unknown

/**
 * Return the exact message for each status. Use an exhaustive switch so
 * adding a new state without a matching branch causes a compile error.
 * Throw if an unexpected status reaches the function at runtime.
 *
 * @example
 * ```ts
 * describeRequest({ status: 'idle' })                    // 'Idle'
 * describeRequest({ status: 'loading' })                 // 'Loading'
 * describeRequest({ status: 'success', data: 0 })        // 'Success'
 * describeRequest({ status: 'error', error: 'Offline' }) // 'Error: Offline'
 * ```
 */
export function describeRequest<T>(_state: RequestState<T>): string {
  throw new Error('TODO: implement describeRequest')
}

// Check your work with `node src/practice/check.mjs practice typescript/narrowing`.
