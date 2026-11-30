// Task: memoize a pure synchronous function. See README.md.
export function memoize<Args extends unknown[], Result>(
  _fn: (...args: Args) => Result,
  _resolver?: (...args: Args) => unknown,
): (...args: Args) => Result {
  throw new Error('TODO: implement memoize')
}
