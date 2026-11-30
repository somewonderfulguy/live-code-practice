export type Cancelable<This, Args extends unknown[]> =
  ((this: This, ...args: Args) => void) & { cancel(): void }

export function throttle<This, Args extends unknown[]>(
  fn: (this: This, ...args: Args) => unknown,
  wait = 0,
): Cancelable<This, Args> {
  if (!Number.isFinite(wait) || wait < 0) throw new RangeError('wait must be finite and nonnegative')
  let timer: ReturnType<typeof setTimeout> | undefined
  const throttled = function (this: This, ...args: Args): void {
    if (timer !== undefined) return
    // Reserve the window before calling fn so reentrant calls are suppressed.
    timer = setTimeout(() => { timer = undefined }, wait)
    fn.apply(this, args)
  }
  throttled.cancel = () => {
    if (timer !== undefined) clearTimeout(timer)
    timer = undefined
  }
  return throttled
}
