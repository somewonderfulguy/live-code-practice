import assert from 'node:assert/strict'

function deferred() {
  let resolve
  let reject
  const promise = new Promise((yes, no) => { resolve = yes; reject = no })
  return { promise, resolve, reject }
}

async function waitFor(condition, label = 'expected asynchronous progress') {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    if (condition()) return
    await Promise.resolve()
  }
  assert.fail(label)
}

const nextTurn = () => new Promise((resolve) => setImmediate(resolve))

async function withFakeTimers(test) {
  const originalSet = globalThis.setTimeout
  const originalClear = globalThis.clearTimeout
  const jobs = new Map()
  const cleared = []
  let nextId = 1
  globalThis.setTimeout = (callback, delay, ...args) => {
    const id = nextId++
    jobs.set(id, { callback: () => callback(...args), delay })
    return id
  }
  globalThis.clearTimeout = (id) => { cleared.push(id); jobs.delete(id) }
  const timers = {
    get size() { return jobs.size },
    get firstDelay() { return jobs.values().next().value?.delay },
    get cleared() { return cleared },
    fireNext() {
      const entry = jobs.entries().next().value
      assert.ok(entry, 'a timer should have been scheduled')
      const [id, job] = entry
      jobs.delete(id)
      job.callback()
    },
  }
  try { await test(timers) }
  finally {
    globalThis.setTimeout = originalSet
    globalThis.clearTimeout = originalClear
  }
}

async function expectRejectedPromise(call, reasonClass) {
  let result
  assert.doesNotThrow(() => { result = call() }, 'invalid input must reject a promise, not throw synchronously')
  assert.equal(typeof result?.then, 'function')
  await assert.rejects(result, reasonClass)
}

async function checkOrderedPool(invoke) {
  const gates = Array.from({ length: 4 }, deferred)
  const started = []
  let active = 0
  let maxActive = 0
  const tasks = gates.map((gate, index) => () => {
    started.push(index)
    active += 1
    maxActive = Math.max(maxActive, active)
    return gate.promise.finally(() => { active -= 1 })
  })
  Object.freeze(tasks)
  const result = invoke(tasks, 2)
  await waitFor(() => started.length === 2)
  assert.deepEqual(started, [0, 1])
  gates[1].resolve('B')
  await waitFor(() => started.length === 3)
  assert.deepEqual(started, [0, 1, 2])
  gates[2].resolve('C')
  await waitFor(() => started.length === 4)
  gates[3].resolve('D')
  gates[0].resolve('A')
  assert.deepEqual(await result, ['A', 'B', 'C', 'D'])
  assert.equal(maxActive, 2)
  assert.equal(active, 0)

  const sequence = []
  assert.deepEqual(await invoke([
    () => { sequence.push(0); return 10 },
    () => { sequence.push(1); return Promise.resolve(20) },
  ], 1), [10, 20])
  assert.deepEqual(sequence, [0, 1])
  assert.deepEqual(await invoke([() => 1, () => Promise.resolve(2)], 99), [1, 2])
  assert.deepEqual(await invoke([], 1), [])
}

async function checkPoolFailure(invoke) {
  const stillRunning = deferred()
  const failing = deferred()
  const started = []
  const reason = { message: 'failure identity' }
  const result = invoke([
    () => { started.push(0); return stillRunning.promise },
    () => { started.push(1); return failing.promise },
    () => { started.push(2); return 'must not start' },
  ], 2)
  await waitFor(() => started.length === 2)
  const rejected = assert.rejects(result, (error) => error === reason)
  failing.reject(reason)
  await rejected
  stillRunning.reject(new Error('late failure must be observed'))
  await nextTurn()
  assert.deepEqual(started, [0, 1])

  const syncReason = new Error('synchronous failure')
  const syncStarted = []
  await assert.rejects(invoke([
    () => { syncStarted.push(0); throw syncReason },
    () => { syncStarted.push(1); return 2 },
  ], 1), (error) => error === syncReason)
  assert.deepEqual(syncStarted, [0])
}

async function checkInvalidLimits(invoke) {
  let calls = 0
  for (const limit of [0, -1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    await expectRejectedPromise(() => invoke([() => { calls += 1 }], limit), RangeError)
    await expectRejectedPromise(() => invoke([], limit), RangeError)
  }
  assert.equal(calls, 0)
}

export default {
  withTimeout: {
    test: async ({ withTimeout: run }) => {
      await withFakeTimers(async (timers) => {
        const value = { id: 1 }
        assert.equal(await run(Promise.resolve(value), 100), value)
        assert.equal(timers.size, 0)
        assert.ok(timers.cleared.length > 0)
        const reason = { problem: true }
        await assert.rejects(run(Promise.reject(reason), 100), (error) => error === reason)
        assert.equal(timers.size, 0)
        assert.equal(await run(Promise.resolve('zero wins'), 0), 'zero wins')
        assert.equal(timers.size, 0)

        const late = deferred()
        const output = run(late.promise, 25)
        assert.equal(timers.firstDelay, 25)
        const rejected = assert.rejects(output, (error) => error instanceof Error && error.message === 'Timeout')
        timers.fireNext()
        await rejected
        late.reject(new Error('late source rejection'))
        await nextTurn()

        for (const invalid of [-1, NaN, Infinity, 2_147_483_648]) {
          await expectRejectedPromise(() => run(Promise.resolve(1), invalid), RangeError)
        }
        assert.equal(timers.size, 0)
      })
    },
  },
  retry: {
    test: async ({ retry: run }) => {
      await withFakeTimers(async (timers) => {
        let calls = 0
        assert.equal(await run(() => { calls += 1; return 'first' }, { retries: 0 }), 'first')
        assert.equal(calls, 1)
        assert.equal(timers.size, 0)

        calls = 0
        const output = run(() => {
          calls += 1
          if (calls === 1) throw new Error('sync failure')
          if (calls === 2) return Promise.reject('async failure')
          return Promise.resolve('ok')
        }, { retries: 2, delayMs: 25 })
        await waitFor(() => timers.size === 1)
        assert.equal(calls, 1)
        assert.equal(timers.firstDelay, 25)
        timers.fireNext()
        await waitFor(() => calls === 2 && timers.size === 1)
        assert.equal(timers.firstDelay, 25)
        timers.fireNext()
        assert.equal(await output, 'ok')
        assert.equal(calls, 3)
        assert.equal(timers.size, 0)

        const failures = ['first', new Error('second'), { last: true }]
        calls = 0
        await assert.rejects(run(() => Promise.reject(failures[calls++]), { retries: 2 }),
          (error) => error === failures[2])
        assert.equal(calls, 3)
        assert.equal(timers.size, 0)

        const first = deferred()
        const second = deferred()
        calls = 0
        const sequential = run(() => (++calls === 1 ? first.promise : second.promise), { retries: 1 })
        assert.equal(calls, 1)
        first.reject('again')
        await waitFor(() => calls === 2)
        second.resolve(42)
        assert.equal(await sequential, 42)

        calls = 0
        for (const options of [
          { retries: -1 }, { retries: 1.5 }, { retries: NaN }, { retries: Infinity },
          { retries: 0, delayMs: -1 }, { retries: 0, delayMs: NaN },
          { retries: 0, delayMs: Infinity }, { retries: 0, delayMs: 2_147_483_648 },
        ]) {
          await expectRejectedPromise(() => run(() => { calls += 1 }, options), RangeError)
        }
        assert.equal(calls, 0)
        assert.equal(timers.size, 0)
      })
    },
  },
  promiseAllSettled: {
    test: async ({ promiseAllSettled, promiseAllSettledPromiseAll }) => {
      const native = Promise.allSettled
      Promise.allSettled = () => { throw new Error('implement without native Promise.allSettled') }
      try {
        for (const run of [promiseAllSettled, promiseAllSettledPromiseAll]) {
          const first = deferred()
          const second = deferred()
          const reason = { failed: true }
          const input = Object.freeze([first.promise, second.promise, 3, Promise.reject(reason)])
          const output = run(input)
          let complete = false
          output.then(() => { complete = true })
          second.resolve(2)
          await nextTurn()
          assert.equal(complete, false, 'must wait for every input')
          first.resolve(1)
          const result = await output
          assert.deepEqual(result, [
            { status: 'fulfilled', value: 1 },
            { status: 'fulfilled', value: 2 },
            { status: 'fulfilled', value: 3 },
            { status: 'rejected', reason },
          ])
          assert.equal(result[3].reason, reason)
          assert.deepEqual(await run([]), [])
          assert.deepEqual(await run([{ then: (resolve) => resolve(9) }]), [{ status: 'fulfilled', value: 9 }])
        }
      } finally { Promise.allSettled = native }
    },
  },
  limitConcurrency: {
    test: async ({ limitConcurrency, limitConcurrencySettled }) => {
      await checkOrderedPool(limitConcurrency)
      await checkPoolFailure(limitConcurrency)
      await checkInvalidLimits(limitConcurrency)
      const settledValues = async (tasks, limit) => {
        const outcomes = await limitConcurrencySettled(tasks, limit)
        return outcomes.map((outcome) => {
          assert.equal(outcome.status, 'fulfilled')
          return outcome.value
        })
      }
      await checkOrderedPool(settledValues)
      await checkInvalidLimits(limitConcurrencySettled)
      const gate = deferred()
      const reasons = [new Error('sync'), { async: true }]
      const started = []
      const result = limitConcurrencySettled([
        () => { started.push(0); return gate.promise },
        () => { started.push(1); throw reasons[0] },
        () => { started.push(2); return Promise.reject(reasons[1]) },
        () => { started.push(3); return 4 },
      ], 2)
      await waitFor(() => started.length === 4)
      gate.resolve(1)
      assert.deepEqual(await result, [
        { status: 'fulfilled', value: 1 },
        { status: 'rejected', reason: reasons[0] },
        { status: 'rejected', reason: reasons[1] },
        { status: 'fulfilled', value: 4 },
      ])
      assert.deepEqual(started, [0, 1, 2, 3])
    },
  },
  mapLimit: {
    test: async ({ mapLimit }) => {
      const invoke = (tasks, limit) => mapLimit(tasks, limit, (task, index) => {
        assert.equal(task, tasks[index], 'mapper receives the item and original index')
        return task()
      })
      await checkOrderedPool(invoke)
      await checkPoolFailure(invoke)
      await checkInvalidLimits(invoke)
      const input = Object.freeze([2, 4, 6])
      assert.deepEqual(await mapLimit(input, 2, (value, index) => Promise.resolve(value + index)), [2, 5, 8])
      let calls = 0
      assert.deepEqual(await mapLimit([], 1, () => { calls += 1 }), [])
      assert.equal(calls, 0)
    },
  },
  promisify: {
    test: async ({ promisify }) => {
      const calls = []
      const format = promisify(function (prefix, id, done) {
        calls.push({ receiver: this, prefix, id, done })
      })
      assert.equal(calls.length, 0)

      const a = { format }
      const b = { format }
      const first = a.format('item', 7)
      const second = b.format('page', 2)
      assert.ok(first instanceof Promise)
      assert.notEqual(first, second)
      assert.equal(calls.length, 2)
      assert.equal(calls[0].receiver, a)
      assert.equal(calls[1].receiver, b)
      assert.deepEqual(calls.map(({ prefix, id }) => [prefix, id]), [['item', 7], ['page', 2]])
      calls[1].done(null, false)
      calls[0].done(undefined, 0)
      calls[0].done(new Error('late error'))
      assert.deepEqual(await Promise.all([first, second]), [0, false])

      const reason = { code: 'MISSING' }
      const fail = promisify((done) => done(reason))
      await assert.rejects(fail(), (error) => error === reason)
      const throws = promisify(() => { throw reason })
      await assert.rejects(throws(), (error) => error === reason)
      assert.equal(await promisify((done) => done(null))(), undefined)
    },
  },
}
