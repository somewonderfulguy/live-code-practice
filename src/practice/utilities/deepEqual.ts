/**
 * Return whether two values have the same recursive structure, including when
 * the inputs contain cycles. Leave both inputs untouched.
 *
 * - Use `Object.is` for primitives and for comparing Date timestamps. Two
 *   invalid Dates compare equal. Ignore extra properties on Dates.
 * - For plain objects and arrays, require the same prototype and the same own
 *   enumerable string and symbol keys with recursively equal data values.
 *   Ignore key enumeration order. Arrays must match in length, holes and
 *   element order.
 * - Functions, unsupported objects such as Maps and class instances, and
 *   objects with enumerable accessors compare equal only by identity.
 * - Track pairs of objects to handle cycles. A shared object on one side may
 *   match multiple independent but structurally equal objects on the other.
 *
 * @example
 * ```ts
 * deepEqual(NaN, NaN)                   // true
 * deepEqual(0, -0)                      // false
 * deepEqual({}, { x: undefined })       // false
 * deepEqual(new Array(1), [undefined])  // false
 *
 * const shared = { id: 1 }
 * deepEqual([shared, shared], [{ id: 1 }, { id: 1 }]) // true
 *
 * const a: { self?: unknown } = {}
 * const b: { self?: unknown } = {}
 * a.self = a
 * b.self = b
 * deepEqual(a, b) // true
 * ```
 *
 * @remarks
 * Aim for time and extra space proportional to the number of distinct
 * object pairs visited and the properties examined for those pairs.
 */
export function deepEqual(_left: unknown, _right: unknown): boolean {
  throw new Error('TODO: implement deepEqual')
}

// Check your work with `node src/practice/check.mjs practice utilities/deepEqual`.
