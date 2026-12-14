// See README.md for the callback contract and usage example.
type Callback<Result> = (error: unknown, result: Result) => void

export function promisify<This, Args extends unknown[], Result>(
  fn: (this: This, ...args: [...Args, done: Callback<Result>]) => void,
): (this: This, ...args: Args) => Promise<Result> {
  return function (...args) {
    return new Promise<Result>((resolve, reject) => {
      const done: Callback<Result> = (error, result) => {
        if (error) reject(error)
        else resolve(result)
      }
      fn.call(this, ...args, done)
    })
  }
}
