/**
 * Use a mapped type's `as` clause to turn each string key into `get` followed
 * by its capitalized name. Each getter takes zero arguments and returns the
 * original property's type. This exercise only describes the function types.
 *
 * - Preserve literals, unions, readonly and optional modifiers. An optional
 *   getter may be absent and its return type includes `undefined`.
 * - Ignore numeric and symbol keys. Keep string keys such as `'1'`.
 * - An object with no string keys yields `{}`. Assume the names stay distinct
 *   after capitalization.
 *
 * @example
 * ```ts
 * type Fields = {
 *   readonly id: number
 *   email?: string
 *   status: 'idle' | 'loading'
 *   0: boolean
 *   '1': 'one'
 * }
 * type Lookup = Getters<Fields>
 * // {
 * //   readonly getId: () => number
 * //   getEmail?: () => string | undefined
 * //   getStatus: () => 'idle' | 'loading'
 * //   get1: () => 'one'
 * // }
 * declare const lookup: Lookup
 * lookup.getEmail?.() // string | undefined
 * lookup.get0()       // Compile error
 * ```
 */
export type Getters<T> = unknown

/**
 * Rename each string key to `on` followed by its capitalized name and
 * `Changed`. Each handler takes the new value of that property and returns
 * `void`. Apply the same key and modifier rules as in `Getters`.
 *
 * @example
 * ```ts
 * type Changes = ChangeHandlers<{ readonly age: number, email?: string }>
 * // {
 * //   readonly onAgeChanged: (value: number) => void
 * //   onEmailChanged?: (value: string | undefined) => void
 * // }
 * declare const handlers: Changes
 * handlers.onAgeChanged(30)           // OK
 * handlers.onEmailChanged?.(undefined) // OK
 * handlers.onAgeChanged('thirty')     // Compile error
 * ```
 */
export type ChangeHandlers<T> = unknown

// Check your work with `node src/practice/check.mjs practice typescript/keyRemapping`.
