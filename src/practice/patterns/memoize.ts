/**
 * Wrap a pure synchronous function so repeated calls with the same key reuse
 * the first successful result. Preserve the argument tuple and return type.
 *
 * - By default, match the entire argument list, including order and length.
 *   Use Map equality (SameValueZero) for each argument. `NaN` matches itself,
 *   both zeros match, and objects and functions match by identity.
 * - If supplied, call `resolver(...args)` to get the complete key. Calls with
 *   the same resolved key share one result.
 * - Cache falsy results, including `undefined`. Let exceptions propagate and
 *   try the function again the next time that key is requested.
 *
 * @example
 * ```ts
 * const pair = memoize((...values: number[]) => ({ values }))
 * const first = pair(2, 3)
 * pair(2, 3) === first // true
 * pair(3, 2) === first // false
 * pair(2) === first    // false
 *
 * const byId = memoize(
 *   (user: { id: number }) => ({ url: '/users/' + user.id }),
 *   user => user.id,
 * )
 * byId({ id: 7 }) === byId({ id: 7 }) // true
 * ```
 *
 * @remarks
 * Assume `fn` depends only on its arguments. Aim for lookup time linear in
 * the argument count. Include any resolver cost and, on a miss, the cost
 * of `fn`. Storage grows with distinct argument prefixes and cached results.
 */
export function memoize<Args extends unknown[], Result>(
  _fn: (...args: Args) => Result,
  _resolver?: (...args: Args) => unknown,
): (...args: Args) => Result {
  throw new Error('TODO: implement memoize')
}

// Check your work with `node src/practice/check.mjs practice patterns/memoize`.
