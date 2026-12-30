/**
 * Return the label inside JavaScript's built-in `[object …]` representation
 * without using `typeof`. For example, `[object Number]` becomes `'Number'`.
 *
 * - Handle primitives, including `null` and `undefined`, as well as objects
 *   that have their own `toString` method or no prototype.
 * - Respect a custom string label supplied through `Symbol.toStringTag`.
 *
 * @example
 * ```ts
 * getTypeTag(42)                         // 'Number'
 * getTypeTag(null)                       // 'Null'
 * getTypeTag(undefined)                  // 'Undefined'
 * getTypeTag([])                         // 'Array'
 * getTypeTag(new Date(0))                // 'Date'
 * getTypeTag({ toString: () => 'Hi' })   // 'Object'
 * getTypeTag({ [Symbol.toStringTag]: 'Cart' }) // 'Cart'
 * ```
 *
 * @remarks
 * An object can supply the label `'Array'` even when `Array.isArray` is false.
 */
export function getTypeTag(_value: unknown): string {
  throw new Error('TODO: implement getTypeTag')
}

// Check your work with `node src/practice/check.mjs practice utilities/getTypeTag`.
