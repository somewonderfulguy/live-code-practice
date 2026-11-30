export async function withClock(run) {
  const oldSet = globalThis.setTimeout
  const oldClear = globalThis.clearTimeout
  const oldNow = Date.now
  const tasks = new Map()
  let now = 0
  let nextId = 1
  globalThis.setTimeout = (callback, delay = 0, ...args) => {
    const id = nextId++
    tasks.set(id, { at: now + Math.max(0, Number(delay) || 0), callback: () => callback(...args) })
    return id
  }
  globalThis.clearTimeout = (id) => { tasks.delete(id) }
  Date.now = () => now
  const clock = {
    pending: () => tasks.size,
    tick(milliseconds) {
      const end = now + milliseconds
      let executed = 0
      while (true) {
        const due = [...tasks].filter(([, task]) => task.at <= end)
          .sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]
        if (!due) break
        if (++executed > 10000) throw new Error('Timer loop did not settle')
        const [id, task] = due
        tasks.delete(id)
        now = task.at
        task.callback()
      }
      now = end
    },
  }
  try { await run(clock) } finally {
    globalThis.setTimeout = oldSet
    globalThis.clearTimeout = oldClear
    Date.now = oldNow
  }
}
