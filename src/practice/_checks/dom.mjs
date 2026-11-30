import { JSDOM } from 'jsdom'
import { act } from 'react'

export async function createHarness() {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/' })
  const previous = new Map()
  for (const [name, value] of Object.entries({
    window: dom.window, document: dom.window.document, navigator: dom.window.navigator,
    HTMLElement: dom.window.HTMLElement, Event: dom.window.Event,
    IS_REACT_ACT_ENVIRONMENT: true,
  })) {
    previous.set(name, Object.getOwnPropertyDescriptor(globalThis, name))
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value })
  }
  const { createRoot } = await import('react-dom/client')
  const container = dom.window.document.querySelector('#root')
  const root = createRoot(container)
  let mounted = true
  return {
    container,
    render: async (element) => { await act(async () => root.render(element)) },
    input: async (input, value) => {
      await act(async () => {
        Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set.call(input, value)
        input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
        input.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
      })
    },
    click: async (element) => { await act(async () => element.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }))) },
    unmount: async () => { if (mounted) { await act(async () => root.unmount()); mounted = false } },
    async cleanup() {
      if (mounted) await act(async () => root.unmount())
      dom.window.close()
      for (const [name, descriptor] of previous) {
        if (descriptor) Object.defineProperty(globalThis, name, descriptor)
        else delete globalThis[name]
      }
    },
  }
}

export function fakeClock() {
  const oldSet = globalThis.setTimeout
  const oldClear = globalThis.clearTimeout
  const oldNow = Date.now
  let now = 0
  let sequence = 0
  const jobs = new Map()
  globalThis.setTimeout = (callback, delay = 0, ...args) => {
    const id = ++sequence
    jobs.set(id, { at: now + Math.max(0, Number(delay) || 0), callback, args })
    return id
  }
  globalThis.clearTimeout = (id) => jobs.delete(id)
  Date.now = () => now
  return {
    tick(duration) {
      const end = now + duration
      let iterations = 0
      while (true) {
        const next = [...jobs].filter(([, job]) => job.at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]
        if (!next) break
        if (++iterations > 10_000) throw new Error('Timer loop did not settle')
        const [id, job] = next
        jobs.delete(id)
        now = job.at
        job.callback(...job.args)
      }
      now = end
    },
    get pending() { return jobs.size },
    restore() {
      globalThis.setTimeout = oldSet
      globalThis.clearTimeout = oldClear
      Date.now = oldNow
    },
  }
}

export function deferred() {
  let resolve
  let reject
  const promise = new Promise((yes, no) => { resolve = yes; reject = no })
  return { promise, resolve, reject }
}
