// See README.md for the full contract, edge cases and focused check command.
export function withTimeout<T>(promise: PromiseLike<T>, timeoutMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    if (!Number.isFinite(timeoutMs) || timeoutMs < 0 || timeoutMs > 2_147_483_647) {
      reject(new RangeError('Invalid timeoutMs'))
      return
    }
    const timer = setTimeout(() => reject(new Error('Timeout')), timeoutMs)
    Promise.resolve(promise).then(
      (value) => { clearTimeout(timer); resolve(value) },
      (reason: unknown) => { clearTimeout(timer); reject(reason) },
    )
  })
}
