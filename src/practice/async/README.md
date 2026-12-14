# Async Practice

Implement promise coordination and bounded concurrency. Each task has a typed
`.ts` starter that throws TODO and a `.resolved.ts` reference. Keep the starter
as your own attempt and compare only after checking it.

## Recommended Order

| Order | Module | Exports | Main idea |
| --- | --- | --- | --- |
| 1 | [withTimeout.ts](withTimeout.ts) | `withTimeout` | Competing completion and timer cleanup |
| 2 | [retry.ts](retry.ts) | `retry` | Sequential retries and last-error propagation |
| 3 | [promiseAllSettled.ts](promiseAllSettled.ts) | `promiseAllSettled`, `promiseAllSettledPromiseAll` | Observe every outcome in input order |
| 4 | [limitConcurrency.ts](limitConcurrency.ts) | `limitConcurrency`, `limitConcurrencySettled` | Schedule lazy tasks with a limit |
| 5 | [mapLimit.ts](mapLimit.ts) | `mapLimit` | Bounded async mapping with indices |
| 6 | [promisify.ts](promisify.ts) | `promisify` | Adapt an error-first callback and preserve the receiver |

Run commands from the repository root after installing its declared dependencies.

```bash
# Check only your selected implementation.
node src/practice/check.mjs practice async/withTimeout

# Check one reference or every async reference.
node src/practice/check.mjs reference async/withTimeout
node src/practice/check.mjs reference async
```

The runner strictly type-checks the selected module, then executes its cases.
A passing reference check validates the answer key, not your independent
progress. Both exports in a module belong to its check.

## Common Rules

- Arrays are dense and readonly. Preserve input ordering in results; completion
  order can differ.
- Return rejected promises for invalid numeric arguments. Check arguments even
  for empty inputs; do not start work when validation fails.
- Propagate the original rejection reason, including non-Error values.
- A synchronous task/mapper/factory throw is handled like a rejected promise.
  Factories and mappers may also return immediate values or promise-like values.
- These helpers do not cancel already-started work. Rejection is not cancellation.
- Keep runtime implementations self-contained. Do not import an active starter
  from a sibling module to implement a reference.

## 1. Add a Timeout

Implement `withTimeout(promise, timeoutMs)`.

```ts
await withTimeout(Promise.resolve('ready'), 1_000) // 'ready'
// A pending operation after its timeout rejects with Error('Timeout').
```

If the input fulfills or rejects before the timer callback, mirror that outcome.
If the timer fires first, reject with an Error whose message is exactly
`'Timeout'`. Clear the timer when the source settles first, both on fulfillment
and rejection. Observe late source rejections even when the timeout has already
won, so they do not become unhandled rejections.

`timeoutMs` must be finite, nonnegative and no greater than `2_147_483_647`;
fractions are allowed and follow the host timer's scheduling. Invalid values
reject with `RangeError`. A zero timeout schedules a timer rather than forcing
an immediate rejection: an already-fulfilled/rejected promise can settle first.
Timing is an event-loop race, not a real-time deadline guarantee. The input
operation continues after a timeout.

Target: `O(1)` bookkeeping and storage, excluding the operation's own work.
Describe the lifetime of both the timer and the input promise.

## 2. Retry a Factory

Implement `retry(fn, { retries, delayMs? })`. Call a fresh factory each time;
retrying an already-created rejected promise cannot restart an operation.

```ts
let attempts = 0
const value = await retry(() => {
  attempts += 1
  if (attempts < 3) throw new Error('not ready')
  return 'ok'
}, { retries: 2 })
// value === 'ok'; attempts === 3
```

`retries` counts additional tries after the initial call. Zero allows one call.
Return on the first success. After the last failure, reject with that exact
reason. Never overlap attempts. A failed attempt is followed by `delayMs` before
the next one; there is no delay before the first attempt, after success or after
the final failure. Missing/zero delay adds no timer.

Validate before calling `fn`: `retries` must be a nonnegative safe integer.
`delayMs` defaults to zero and must be finite, nonnegative and at most
`2_147_483_647`. Invalid options reject with `RangeError` and make zero calls.

Target: `O(a)` orchestration for `a <= retries + 1` attempts and `O(1)` storage.
Wall-clock duration is the sum of attempt durations plus delays between failed
attempts. This exercise retries all failures; a production policy would also
decide which operations and failures are appropriate to retry.

## 3. Collect Every Promise Outcome

Implement `promiseAllSettled(promises)` without native `Promise.allSettled`.
The primary version uses its own completion counting. Implement the original
companion `promiseAllSettledPromiseAll` with `Promise.all` after converting each
input into a promise that fulfills with a tagged outcome.

```ts
await promiseAllSettled([Promise.resolve(1), Promise.reject('bad'), 3])
// [
//   { status: 'fulfilled', value: 1 },
//   { status: 'rejected', reason: 'bad' },
//   { status: 'fulfilled', value: 3 },
// ]
```

Accept promise-like inputs and immediate values. Attach handlers to every input
without waiting for earlier inputs to finish. Wait for all outcomes and retain
input order. Empty input fulfills with `[]`. An input rejection becomes a result
record rather than rejecting the aggregate; preserve its reason unchanged.
Do not modify the input array.

Target: `O(n)` handlers and result storage. Waiting duration depends on the
slowest input. Already-created promises are already running: this operation
does not impose a concurrency limit.

## 4. Limit Concurrent Lazy Tasks

Implement `limitConcurrency(tasks, limit)`. Receive functions, not promises
whose work has already started. Invoke tasks in input order and maintain no
more than `limit` unsettled invocations.

```ts
await limitConcurrency([
  () => Promise.resolve('A'),
  () => Promise.resolve('B'),
  () => Promise.resolve('C'),
], 2) // ['A', 'B', 'C']
```

- Fill available slots and start another task when one completes.
- Return ordered results after all tasks succeed.
- Reject promptly with the first observed failure, including synchronous
  throws. Stop scheduling new tasks after that failure is observed.
- Already-started tasks continue; observe their outcomes and do not turn a late
  rejection into an unhandled rejection. Do not promise cancellation.
- A limit of 1 is sequential; a limit above the input length starts only the
  available tasks. Empty input fulfills with `[]`.
- `limit` must be a positive safe integer. Reject invalid limits with
  `RangeError`, including for empty input, and invoke no tasks.

The original bonus, `limitConcurrencySettled(tasks, limit)`, follows the same
scheduling and validation rules but keeps running after task failures. Return
one `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }` for each
task, in input order. Only invalid arguments reject the aggregate.

Target: `O(n)` scheduling work, `O(n)` result storage and at most
`min(limit, n)` active operations. Wall-clock duration depends on task durations
and scheduling; it is not `O(n)` milliseconds.

## 5. Map with a Concurrency Limit

Implement `mapLimit(items, limit, mapper)`. Call `mapper(item, index)` once per
started input item. The mapper may return a value or a promise-like value.
Follow the same positive-safe-integer limit, failure and scheduling rules as
`limitConcurrency`, without importing that task's runtime implementation.

```ts
await mapLimit([2, 4, 6], 2, async (value, index) => value + index)
// [2, 5, 8]
```

Preserve result order even when later items finish first. With an empty input,
return `[]` and never call the mapper; validate the limit first. Do not mutate
the items. Reject on the first observed mapper failure and stop starting later
items after it is observed. Already-running mapper calls keep their own work.

Target: `O(n)` orchestration, `O(n)` result storage and at most
`min(limit, n)` active mapper calls, excluding the mapper's own cost.

## 6. Promisify an Error-First Callback

Implement `promisify(fn)`. Return a function that takes the original arguments
and returns a fresh promise. When called, it must invoke `fn` once with the
caller's `this`, the arguments in order and an error-first callback appended.
Creating the wrapper should leave `fn` idle.

```ts
function format(this: { prefix: string }, id: number, done: (error: Error | null, value: string) => void) {
  done(null, this.prefix + id)
}

const api = { prefix: 'item-', format: promisify(format) }
const label: string = await api.format(7) // 'item-7'
```

A truthy callback error rejects the promise with that same reason. Otherwise,
resolve with the callback's single result, including `0`, `false` or `undefined`.
The callback can run immediately or later. A synchronous throw from `fn`
rejects the promise. The first settlement wins.

Keep the argument tuple, receiver type and promised result inferred. Callers
should get a type error for a wrong argument or a missing required receiver.
For `n` original arguments, forwarding takes `O(n)` time and temporary space.

## Deterministic Checks

The cases in [checks.mjs](checks.mjs) coordinate deferred promises explicitly.
They verify ordering, maximum active work, queued work after failures and
synchronous throws without depending on elapsed wall-clock time. Timeout and
retry-delay checks temporarily replace the timer functions and fire callbacks
manually; those functions are restored after each check.

## Earlier Work

All 10 previous files are preserved byte-for-byte in
[attempts/legacy](attempts/legacy). See the [archive map](attempts/README.md).
Some older files named `.resolved.ts` were empty; the new references are checked
implementations rather than evidence those old exercises were completed.
