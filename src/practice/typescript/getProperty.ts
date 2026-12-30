/**
 * Read one property from an object. Write the generic signature and body so
 * the caller gets the exact type of the selected property.
 *
 * - Accept readonly objects and string, numeric or symbol keys.
 * - Reject `null` and keys outside the object's type at compile time.
 * - Keep literal values precise. Reading a missing optional property returns
 *   `undefined`, so its type must include `undefined`.
 *
 * @example
 * ```ts
 * const user: { name: string, email?: string } = { name: 'Ada' }
 * getProperty(user, 'name')  // 'Ada' with type string
 * getProperty(user, 'email') // undefined with type string | undefined
 * getProperty(user, 'age')   // Compile error
 *
 * const id = Symbol('id')
 * const row = { [id]: 7, 0: 'first' } as const
 * getProperty(row, id) // Literal type 7
 * getProperty(row, 0)  // Literal type 'first'
 * ```
 *
 * @remarks
 * Use a single property lookup. Be ready to explain how the key constrains
 * the return type without using `any`.
 */
export function getProperty(_object: unknown, _key: PropertyKey): unknown {
  throw new Error('TODO: implement getProperty and its generic signature')
}

// Check your work with `node src/practice/check.mjs practice typescript/getProperty`.
