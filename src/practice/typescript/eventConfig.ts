/**
 * Turn a union of events into a map of required handlers. Use a mapped type's
 * `as` clause so each event's `kind` supplies its handler's key. The handler
 * takes the complete event of that specific kind and returns `void`.
 *
 * - Assume distinct string literal kinds. Reject events with a missing or
 *   non-string `kind` at compile time.
 * - Require one handler per kind. Reject extra keys on fresh object literals.
 * - A single event yields one handler. `never` yields an empty map.
 * - This is a type-only exercise. No runtime registration or dispatch is needed.
 *
 * @example
 * ```ts
 * type Square = { kind: 'square', x: number, y: number }
 * type Circle = { kind: 'circle', radius: number }
 * type Handlers = EventConfig<Square | Circle>
 * // {
 * //   square: (event: Square) => void
 * //   circle: (event: Circle) => void
 * // }
 *
 * declare const handlers: Handlers
 * handlers.circle({ kind: 'circle', radius: 3 })   // OK
 * handlers.circle({ kind: 'circle' })              // Compile error
 * handlers.circle({ kind: 'square', x: 2, y: 1 })  // Compile error
 * ```
 */
export type EventConfig<Events extends { kind: string }> = unknown

// Check your work with `node src/practice/check.mjs practice typescript/eventConfig`.
