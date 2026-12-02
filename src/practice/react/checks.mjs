import assert from 'node:assert/strict'
import { act, createElement as h, StrictMode } from 'react'
import { createHarness, deferred, fakeClock } from '../_checks/dom.mjs'
import controlledForm from './checks/controlledForm.mjs'
import taskList from './checks/taskList.mjs'
import accordion from './checks/accordion.mjs'

export default {
  useDebounce: {
    async test({ useDebounce }) {
      const clock = fakeClock()
      const ui = await createHarness()
      let observed
      function Probe({ value, delay = 100 }) {
        observed = useDebounce(value, delay)
        return h('output', null, typeof observed === 'function' ? 'function' : String(observed))
      }
      try {
        await ui.render(h(Probe, { value: 'first' }))
        assert.equal(observed, 'first')
        await ui.render(h(Probe, { value: 'second' }))
        await act(async () => clock.tick(99))
        assert.equal(observed, 'first')
        await ui.render(h(Probe, { value: 'latest' }))
        await act(async () => clock.tick(1))
        assert.equal(observed, 'first', 'superseded timer must be cancelled')
        await act(async () => clock.tick(99))
        assert.equal(observed, 'latest')
        await ui.render(h(Probe, { value: 'new delay', delay: 20 }))
        await act(async () => clock.tick(20))
        assert.equal(observed, 'new delay')
        let called = 0
        const fn = () => { called += 1 }
        await ui.render(h(Probe, { value: fn, delay: 0 }))
        await act(async () => clock.tick(0))
        assert.equal(observed, fn, 'function values must be stored, not called as state updaters')
        assert.equal(called, 0)
        await ui.render(h(Probe, { value: 'pending' }))
        await ui.unmount()
        assert.equal(clock.pending, 0, 'unmount must clear the timer')
      } finally { await ui.cleanup(); clock.restore() }
    },
  },
  useQuery: {
    async test({ useQuery }) {
      const ui = await createHarness()
      const calls = []
      let result
      function Probe({ queryKey, enabled = true }) {
        result = useQuery({ queryKey, enabled, queryFn: (signal) => {
          const request = deferred()
          calls.push({ ...request, signal, queryKey })
          return request.promise
        } })
        return h('output', null, result.status)
      }
      try {
        await ui.render(h(Probe, { queryKey: 'a' }))
        assert.equal(result.status, 'loading')
        assert.equal(calls.length, 1)
        await ui.render(h(Probe, { queryKey: 'a' }))
        assert.equal(calls.length, 1, 'a fresh inline callback must not cause a refetch loop')
        await ui.render(h(Probe, { queryKey: 'b' }))
        assert.equal(calls[0].signal.aborted, true)
        assert.equal(calls.length, 2)
        await act(async () => calls[0].resolve('stale'))
        assert.equal(result.status, 'loading')
        await act(async () => calls[1].resolve(0))
        assert.equal(result.status, 'success')
        assert.equal(result.data, 0, 'falsy data is a valid result')
        await act(async () => result.refetch())
        assert.equal(result.status, 'loading')
        await act(async () => calls[2].reject('network failure'))
        assert.equal(result.status, 'error')
        assert.equal(result.error.message, 'network failure')
        await act(async () => result.refetch())
        await act(async () => calls[3].resolve([]))
        assert.equal(result.status, 'success')
        assert.deepEqual(result.data, [])
        assert.equal(result.error, null)
        await ui.render(h(Probe, { queryKey: 'disabled', enabled: false }))
        assert.equal(result.status, 'idle')
        assert.equal(calls.length, 4)
        await act(async () => result.refetch())
        assert.equal(calls.length, 4)
        await ui.render(h(StrictMode, null, h(Probe, { queryKey: 'strict' })))
        assert.equal(calls.at(-2).signal.aborted, true, 'StrictMode cleanup must abort the superseded request')
        await ui.unmount()
        assert.equal(calls.at(-1).signal.aborted, true)
        await act(async () => calls.at(-1).reject(new Error('late failure')))
      } finally { await ui.cleanup() }
    },
  },
  debounce: {
    file: 'debounce.tsx', reference: 'debounce.resolved.tsx',
    async test(implementation) {
      for (const name of ['ComponentDebounce', 'ComponentUseDebounce']) {
        const ui = await createHarness()
        const clock = fakeClock()
        const searches = []
        try {
          await ui.render(h(implementation[name], { onSearch: (value) => searches.push(value), delayMs: 50 }))
          assert.deepEqual(searches, [], `${name}: initial mount should not publish`)
          const input = ui.container.querySelector('input')
          assert.equal(input.labels[0].textContent.trim(), 'Search')
          await ui.input(input, 'a')
          assert.equal(input.value, 'a', 'controlled input must update immediately')
          await act(async () => clock.tick(49))
          await ui.input(input, 'ab')
          await act(async () => clock.tick(49))
          assert.deepEqual(searches, [])
          await act(async () => clock.tick(1))
          assert.deepEqual(searches, ['ab'])
          assert.equal(ui.container.querySelector('output').textContent, 'ab')
          await ui.input(input, 'cancelled')
          await ui.unmount()
          await act(async () => clock.tick(100))
          assert.deepEqual(searches, ['ab'])
        } finally { await ui.cleanup(); clock.restore() }
      }
    },
  },
  controlledForm,
  taskList,
  accordion,
  searchablePosts: {
    file: 'searchablePosts.tsx', reference: 'searchablePosts.resolved.tsx',
    async test({ SearchablePosts }) {
      const ui = await createHarness()
      const clock = fakeClock()
      const calls = []
      const searchPosts = (query, signal) => {
        const request = deferred()
        calls.push({ ...request, query, signal })
        return request.promise
      }
      try {
        await ui.render(h(SearchablePosts, { searchPosts, delayMs: 50 }))
        assert.match(ui.container.textContent, /Loading posts/)
        assert.equal(calls[0].query, '')
        await act(async () => calls[0].resolve([]))
        assert.match(ui.container.textContent, /No posts found/)
        const input = ui.container.querySelector('input')
        assert.equal(input.labels[0].textContent.trim(), 'Search posts')
        await ui.input(input, 'Ada')
        await act(async () => clock.tick(49))
        assert.equal(calls.length, 1)
        await act(async () => clock.tick(1))
        assert.equal(calls[1].query, 'Ada')
        await ui.input(input, 'Lin')
        await act(async () => clock.tick(50))
        assert.equal(calls[1].signal.aborted, true)
        await act(async () => calls[1].resolve([{ id: 1, title: 'Stale', body: 'ignored' }]))
        assert.doesNotMatch(ui.container.textContent, /Stale/)
        await act(async () => calls[2].resolve([{ id: 2, title: 'Lin', body: 'Current result' }]))
        assert.match(ui.container.querySelector('ul').textContent, /Lin.*Current result/)
        await ui.input(input, 'bad')
        await act(async () => clock.tick(50))
        await act(async () => calls[3].reject(new Error('Offline')))
        assert.equal(ui.container.querySelector('[role="alert"]').textContent, 'Offline')
        await ui.click(ui.container.querySelector('button'))
        assert.equal(calls[4].query, 'bad')
        await act(async () => calls[4].resolve([]))
        assert.match(ui.container.textContent, /No posts found/)
        assert.equal(ui.container.querySelector('[role="alert"]'), null)
        await ui.input(input, 'unmount')
        await act(async () => clock.tick(50))
        await ui.unmount()
        assert.equal(calls.at(-1).signal.aborted, true)
      } finally { await ui.cleanup(); clock.restore() }
    },
  },
}
