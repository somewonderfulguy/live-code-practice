// See README.md for the callback contract and usage example.
type Callback<Result> = (error: unknown, result: Result) => void

export function promisify<This, Args extends unknown[], Result>(
  fn: (this: This, ...args: [...Args, done: Callback<Result>]) => void,
): (this: This, ...args: Args) => Promise<Result> {
  throw new Error('TODO: implement promisify')
}
