// Task: leading-only throttle; suppress calls until the delay elapses. See README.md.
export type Cancelable<This, Args extends unknown[]> =
  ((this: This, ...args: Args) => void) & { cancel(): void }

export function throttle<This, Args extends unknown[]>(
  _fn: (this: This, ...args: Args) => unknown,
  _wait = 0,
): Cancelable<This, Args> {
  throw new Error('TODO: implement throttle')
}
