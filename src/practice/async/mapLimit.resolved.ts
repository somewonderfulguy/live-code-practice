// See README.md for the full contract, edge cases and focused check command.
export function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  mapper: (item: T, index: number) => R | PromiseLike<R>,
): Promise<R[]> {
  return new Promise((resolve, reject) => {
    if (!Number.isSafeInteger(limit) || limit < 1) {
      reject(new RangeError('Invalid limit'))
      return
    }
    const result: R[] = new Array(items.length)
    if (items.length === 0) { resolve(result); return }
    let next = 0
    let completed = 0
    let failed = false
    const fail = (reason: unknown): void => { failed = true; reject(reason) }
    const startNext = (): void => {
      if (failed || next >= items.length) return
      const index = next++
      try {
        Promise.resolve(mapper(items[index]!, index)).then(
          (value) => {
            if (failed) return
            result[index] = value
            completed += 1
            if (completed === items.length) resolve(result)
            else startNext()
          },
          fail,
        )
      } catch (reason) { fail(reason) }
    }
    for (let worker = 0; worker < Math.min(limit, items.length); worker += 1) startNext()
  })
}
