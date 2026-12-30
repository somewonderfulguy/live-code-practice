/**
 * Apply a partial update to a plain data record. Infer the result type from
 * the first argument alone. Check the patch against that type without
 * letting the patch widen it.
 *
 * - Always return a new object, even for an empty patch. Leave both inputs
 *   untouched. A supplied value such as `false` or `0` replaces the old one.
 * - Merge only at the top level. Keep unchanged nested objects by reference.
 *   A replacement must provide all required fields of that nested type.
 * - Reject `null` entities, wrong field types and extra keys in fresh patch
 *   literals at compile time. With `exactOptionalPropertyTypes`, `email?: string`
 *   allows omission but rejects an explicit `undefined`.
 *
 * @example
 * ```ts
 * const user = { id: 7, name: 'Ada', settings: { dark: true } }
 * const next = updateEntity(user, { name: 'Lin' })
 * // { id: 7, name: 'Lin', settings: { dark: true } } with type typeof user
 * next.settings === user.settings // true
 * user.name                       // 'Ada'
 * updateEntity(user, {}) === user // false
 *
 * updateEntity(user, { name: 42 })     // Compile error
 * updateEntity(user, { age: 30 })      // Compile error
 * updateEntity(user, { settings: {} }) // Compile error
 * ```
 *
 * @remarks
 * TypeScript checks extra fields on fresh literals. This exercise requires
 * no runtime validation of arbitrary input. Aim for O(e + p) time over the
 * enumerable fields of the entity and patch, and O(k) space for k output keys.
 */
export function updateEntity(_entity: object, _patch: object): object {
  throw new Error('TODO: implement updateEntity and its generic signature')
}

// Check your work with `node src/practice/check.mjs practice typescript/updateEntity`.
