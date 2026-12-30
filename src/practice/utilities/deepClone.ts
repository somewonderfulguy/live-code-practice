/**
 * Copy a data graph so that changing a nested object in the copy leaves the
 * original untouched. Preserve cycles and shared references within the copy.
 *
 * - Return primitives unchanged and keep functions by reference.
 * - Create fresh arrays with the same length and holes. Create fresh plain
 *   objects with the original prototype, including `null`.
 * - Recursively copy own enumerable string and symbol data properties. Treat
 *   `__proto__` as a data key without changing the prototype. Skip non-enumerable
 *   properties and ignore descriptor flags.
 * - Copy a Date by its timestamp, including an invalid Date. Ignore custom Date
 *   properties.
 *
 * @throws TypeError for an enumerable accessor or an unsupported object such
 * as a Map, Set, RegExp, class instance or Date subclass.
 *
 * @example
 * ```ts
 * const user = { name: 'Ada' }
 * const original = { author: user, editor: user }
 * const copy = deepClone(original)
 * copy.author === user        // false
 * copy.author === copy.editor // true
 * copy.author.name = 'Lin'
 * user.name                   // 'Ada'
 *
 * const cycle: { self?: unknown } = {}
 * cycle.self = cycle
 * const cloned = deepClone(cycle)
 * cloned.self === cloned // true
 * 0 in deepClone(new Array(2)) // false
 * ```
 *
 * @remarks
 * Use a WeakMap to track visited objects. Aim for linear time and space in
 * the values and properties visited. Recursion also uses stack space
 * proportional to the nesting depth.
 */
export function deepClone<T>(_value: T): T {
  throw new Error('TODO: implement deepClone')
}

// Check your work with `node src/practice/check.mjs practice utilities/deepClone`.
