type Node<Result> = {
  children: Map<unknown, Node<Result>>
  cached: boolean
  value: Result | undefined
}
const makeNode = <Result>(): Node<Result> => ({
  children: new Map(), cached: false, value: undefined,
})

export function memoize<Args extends unknown[], Result>(
  fn: (...args: Args) => Result,
  resolver?: (...args: Args) => unknown,
): (...args: Args) => Result {
  if (resolver) {
    const values = new Map<unknown, Result>()
    return (...args) => {
      const key = resolver(...args)
      if (values.has(key)) return values.get(key) as Result
      const result = fn(...args)
      values.set(key, result)
      return result
    }
  }
  // A trie preserves argument order, arity and object identity without JSON keys.
  const root = makeNode<Result>()
  return (...args) => {
    let node = root
    for (const arg of args) {
      let child = node.children.get(arg)
      if (!child) {
        child = makeNode<Result>()
        node.children.set(arg, child)
      }
      node = child
    }
    if (node.cached) return node.value as Result
    const value = fn(...args) // A thrown error is not cached.
    node.value = value
    node.cached = true
    return value
  }
}
