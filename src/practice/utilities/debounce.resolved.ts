export type Cancelable<This, Args extends unknown[]> =
  ((this: This, ...args: Args) => void) & { cancel(): void }

export function debounce<This, Args extends unknown[]>(
  fn: (this: This, ...args: Args) => unknown,
  wait = 0,
): Cancelable<This, Args> {
  if (!Number.isFinite(wait) || wait < 0) throw new RangeError('wait must be finite and nonnegative')
  let timer: ReturnType<typeof setTimeout> | undefined
  const debounced = function (this: This, ...args: Args): void {
    if (timer !== undefined) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = undefined
      fn.apply(this, args)
    }, wait)
  }
  debounced.cancel = () => {
    if (timer !== undefined) clearTimeout(timer)
    timer = undefined
  }
  return debounced
}
