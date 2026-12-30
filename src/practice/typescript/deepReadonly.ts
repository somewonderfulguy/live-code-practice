/**
 * Recursively make plain object properties, arrays and tuples readonly
 * at compile time. Accept both mutable and already readonly inputs.
 *
 * - Preserve optional properties, tuple positions, labels, optional elements
 *   and rest elements. Recurse into objects inside arrays and tuples.
 * - Keep primitives, `unknown` and `never` unchanged. Handle unions member by
 *   member, including `null` and `undefined`.
 * - Treat functions as atomic values. Preserve call signatures and leave
 *   their return types unchanged.
 *
 * @example
 * ```ts
 * type State = {
 *   profile?: { tags: string[] }
 *   row: [id: number, details?: { active: boolean }]
 *   create: () => { name: string }
 * }
 * declare const state: DeepReadonly<State>
 * state.profile?.tags.push('new') // Compile error
 * state.row[0] = 2                // Compile error
 * const details = state.row[1]    // { readonly active: boolean } | undefined
 * const draft = state.create()
 * draft.name = 'Lin'              // OK
 * ```
 *
 * @remarks
 * This type restricts writes through the typed reference. The runtime object
 * can still change through another mutable reference. `Date`, `Map`, `Set`
 * and other class instances are outside this exercise.
 */
export type DeepReadonly<T> = unknown

// Check your work with `node src/practice/check.mjs practice typescript/deepReadonly`.
