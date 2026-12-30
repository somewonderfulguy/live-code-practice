/**
 * Collect one property from every object in a fresh array. Write a generic
 * signature that infers the result's element type from the selected key.
 *
 * - Accept readonly arrays and tuples. Preserve input order, duplicates and
 *   object references. Leave the array and its items untouched.
 * - Keep an `undefined` entry for each missing optional property.
 * - Preserve the union of literal values when the caller passes a const tuple.
 * - Reject invalid keys and arrays of primitives at compile time.
 *
 * @example
 * ```ts
 * type Person = { name: string, email?: string }
 * const people: readonly Person[] = [
 *   { name: 'Ada', email: 'ada@example.com' },
 *   { name: 'Lin' },
 * ]
 * pluck(people, 'name')  // ['Ada', 'Lin'] with type string[]
 * pluck(people, 'email') // ['ada@example.com', undefined]
 *                        // with type (string | undefined)[]
 * pluck(people, 'id')    // Compile error
 *
 * const empty: Person[] = []
 * pluck(empty, 'name') // [] with type string[]
 * pluck([{ id: 2 }, { id: 1 }] as const, 'id') // [2, 1] with type (2 | 1)[]
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(n) result space for n items.
 */
export function pluck(_items: readonly object[], _key: PropertyKey): unknown[] {
  throw new Error('TODO: implement pluck and its generic signature')
}

// Check your work with `node src/practice/check.mjs practice typescript/pluck`.
