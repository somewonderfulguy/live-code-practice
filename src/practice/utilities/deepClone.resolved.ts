export function deepClone<T>(value: T): T {
  const seen = new WeakMap<object, object>()
  const clone = (input: unknown): unknown => {
    if (input === null || typeof input !== 'object') return input
    const cached = seen.get(input)
    if (cached) return cached
    if (input instanceof Date) {
      if (Object.getPrototypeOf(input) !== Date.prototype) throw new TypeError('Date subclasses are unsupported')
      const output = new Date(input.getTime())
      seen.set(input, output)
      return output
    }
    const prototype: unknown = Object.getPrototypeOf(input)
    if (!Array.isArray(input) && prototype !== Object.prototype && prototype !== null) {
      throw new TypeError('Only arrays, plain objects and Date values are supported')
    }
    const output: object = Array.isArray(input)
      ? new Array<unknown>(input.length)
      : Object.create(prototype as object | null) as object
    seen.set(input, output)
    for (const key of Reflect.ownKeys(input)) {
      const descriptor = Object.getOwnPropertyDescriptor(input, key)
      if (!descriptor?.enumerable) continue
      if (!('value' in descriptor)) throw new TypeError('Accessors are outside the data contract')
      Object.defineProperty(output, key, {
        value: clone(descriptor.value), enumerable: true, configurable: true, writable: true,
      })
    }
    return output
  }
  return clone(value) as T
}
