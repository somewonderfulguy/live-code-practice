// See README.md for the full contract, edge cases and focused check command.
export type Task<T> = () => T | PromiseLike<T>
export type SettledResult<T> =
  | { status: 'fulfilled'; value: T }
  | { status: 'rejected'; reason: unknown }

export function limitConcurrency<T>(tasks: readonly Task<T>[], limit: number): Promise<T[]> {
  return new Promise((resolve, reject) => {
    if (!Number.isSafeInteger(limit) || limit < 1) {
      reject(new RangeError('Invalid limit'))
      return
    }
    const results: T[] = new Array(tasks.length)
    if (tasks.length === 0) { resolve(results); return }
    let next = 0
    let completed = 0
    let failed = false
    const fail = (reason: unknown): void => { failed = true; reject(reason) }
    const startNext = (): void => {
      if (failed || next >= tasks.length) return
      const index = next++
      try {
        const task = tasks[index]!
        Promise.resolve(task()).then(
          (value) => {
            if (failed) return
            results[index] = value
            completed += 1
            if (completed === tasks.length) resolve(results)
            else startNext()
          },
          fail,
        )
      } catch (reason) { fail(reason) }
    }
    for (let worker = 0; worker < Math.min(limit, tasks.length); worker += 1) startNext()
  })
}

export function limitConcurrencySettled<T>(
  tasks: readonly Task<T>[],
  limit: number,
): Promise<SettledResult<T>[]> {
  return new Promise((resolve, reject) => {
    if (!Number.isSafeInteger(limit) || limit < 1) {
      reject(new RangeError('Invalid limit'))
      return
    }
    const results: SettledResult<T>[] = new Array(tasks.length)
    if (tasks.length === 0) { resolve(results); return }
    let next = 0
    let completed = 0
    const finish = (index: number, result: SettledResult<T>): void => {
      results[index] = result
      completed += 1
      if (completed === tasks.length) resolve(results)
      else startNext()
    }
    const startNext = (): void => {
      if (next >= tasks.length) return
      const index = next++
      try {
        const task = tasks[index]!
        Promise.resolve(task()).then(
          (value) => finish(index, { status: 'fulfilled', value }),
          (reason: unknown) => finish(index, { status: 'rejected', reason }),
        )
      } catch (reason) {
        void Promise.resolve().then(() => finish(index, { status: 'rejected', reason }))
      }
    }
    for (let worker = 0; worker < Math.min(limit, tasks.length); worker += 1) startNext()
  })
}
