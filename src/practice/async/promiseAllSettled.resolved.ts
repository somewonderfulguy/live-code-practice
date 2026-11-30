// See README.md for the full contract, edge cases and focused check command.
export type SettledResult<T> =
  | { status: 'fulfilled'; value: T }
  | { status: 'rejected'; reason: unknown }

export function promiseAllSettled<T>(
  promises: readonly (T | PromiseLike<T>)[],
): Promise<SettledResult<T>[]> {
  return new Promise((resolve) => {
    const result: SettledResult<T>[] = new Array(promises.length)
    if (promises.length === 0) { resolve(result); return }
    let remaining = promises.length
    const finish = (index: number, value: SettledResult<T>): void => {
      result[index] = value
      remaining -= 1
      if (remaining === 0) resolve(result)
    }
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        (value) => finish(index, { status: 'fulfilled', value }),
        (reason: unknown) => finish(index, { status: 'rejected', reason }),
      )
    })
  })
}

export function promiseAllSettledPromiseAll<T>(
  promises: readonly (T | PromiseLike<T>)[],
): Promise<SettledResult<T>[]> {
  return Promise.all(promises.map((promise) =>
    Promise.resolve(promise).then<SettledResult<T>, SettledResult<T>>(
      (value) => ({ status: 'fulfilled', value }),
      (reason: unknown) => ({ status: 'rejected', reason }),
    ),
  ))
}
