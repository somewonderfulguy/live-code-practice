// Task: trailing debounce with cancellation and preserved this/arguments. See README.md.
export type Cancelable<This, Args extends unknown[]> =
  ((this: This, ...args: Args) => void) & { cancel(): void }

export function debounce<This, Args extends unknown[]>(
  _fn: (this: This, ...args: Args) => unknown,
  _wait = 0,
): Cancelable<This, Args> {
  throw new Error('TODO: implement debounce')
}
