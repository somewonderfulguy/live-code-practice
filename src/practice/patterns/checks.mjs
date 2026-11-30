import assert from 'node:assert/strict'
import { withClock } from './checks/fakeClock.mjs'

export default {
  createUndoRedo: { test({ createUndoRedo }) {
    const manager = createUndoRedo('A')
    assert.equal(manager.getCurrent(), 'A')
    assert.equal(manager.undo(), 'A')
    assert.equal(manager.redo(), 'A')
    manager.set('B'); manager.set('C')
    assert.equal(manager.undo(), 'B')
    assert.equal(manager.undo(), 'A')
    assert.equal(manager.undo(), 'A')
    assert.equal(manager.redo(), 'B')
    manager.set('D')
    assert.equal(manager.redo(), 'D')
    assert.equal(manager.undo(), 'B')
    assert.equal(manager.redo(), 'D')
    const reference = { value: 1 }
    const objects = createUndoRedo(reference)
    objects.set(undefined)
    assert.equal(objects.getCurrent(), undefined)
    assert.equal(objects.undo(), reference)
    assert.equal(objects.redo(), undefined)
  } },
  memoize: { test({ memoize }) {
    let calls = 0
    const sum = memoize((...args) => { calls++; return args.reduce((a, b) => a + b, 0) })
    assert.equal(sum(1, 2), 3); assert.equal(sum(1, 2), 3)
    assert.equal(calls, 1)
    assert.equal(sum(2, 1), 3); assert.equal(calls, 2)
    assert.equal(sum(), 0); assert.equal(sum(), 0); assert.equal(calls, 3)
    let identities = 0
    const identity = memoize((value) => { identities++; return value })
    const one = { id: 1 }, another = { id: 1 }
    assert.equal(identity(one), one); identity(one); identity(another)
    assert.equal(identities, 2)
    identity(undefined); identity(undefined)
    assert.equal(identities, 3)
    identity(NaN); identity(NaN)
    assert.equal(identities, 4)
    let failures = 0
    const retry = memoize(() => { failures++; throw new Error('failed') })
    assert.throws(() => retry(), /failed/); assert.throws(() => retry(), /failed/)
    assert.equal(failures, 2)
    let keyedCalls = 0
    const keyed = memoize((record) => { keyedCalls++; return record.id }, (record) => record.id)
    assert.equal(keyed({ id: 'a' }), 'a'); keyed({ id: 'a' })
    assert.equal(keyedCalls, 1)
    const arity = memoize((...args) => args.length)
    assert.equal(arity(), 0); assert.equal(arity(undefined), 1)
  } },
  observer: { test({ createObserver, createPubSub }) {
    const observer = createObserver()
    const seen = []
    const callback = (message) => seen.push(['first', message])
    const unsubscribe = observer.subscribe(callback)
    observer.subscribe(callback) // Same function is one subscriber.
    const other = observer.subscribe((message) => seen.push(['second', message]))
    observer.publish(1)
    assert.deepEqual(seen, [['first', 1], ['second', 1]])
    unsubscribe(); unsubscribe()
    observer.publish(2)
    assert.deepEqual(seen.at(-1), ['second', 2])
    other(); observer.publish(3)
    assert.equal(seen.length, 3)
    const snapshot = createObserver()
    const order = []
    let removeSecond = () => {}
    snapshot.subscribe(() => { order.push(1); removeSecond(); snapshot.subscribe(() => order.push(3)) })
    removeSecond = snapshot.subscribe(() => order.push(2))
    snapshot.publish(null)
    assert.deepEqual(order, [1, 2])
    const pubsub = createPubSub()
    const topics = []
    const stopA = pubsub.subscribe('a', (message) => topics.push(['a', message]))
    pubsub.subscribe('b', (message) => topics.push(['b', message]))
    pubsub.publish('missing', 0); pubsub.publish('a', 1); pubsub.publish('b', 2)
    stopA(); pubsub.publish('a', 3)
    const stopNew = pubsub.subscribe('a', (message) => topics.push(['new', message]))
    stopA(); pubsub.publish('a', 4); stopNew()
    assert.deepEqual(topics, [['a', 1], ['b', 2], ['new', 4]])
    const errors = createObserver()
    errors.subscribe(() => { throw new Error('listener failed') })
    assert.throws(() => errors.publish(null), /listener failed/)
  } },
  throttle: { async test({ throttle }) {
    await withClock((clock) => {
      const seen = []
      const throttled = throttle(function (value) { seen.push([this.name, value]) }, 10)
      const context = { name: 'Ada', run: throttled }
      assert.equal(context.run(1), undefined)
      context.run(2)
      assert.deepEqual(seen, [['Ada', 1]])
      clock.tick(9); context.run(3)
      assert.equal(seen.length, 1)
      clock.tick(1); context.run(4)
      assert.deepEqual(seen, [['Ada', 1], ['Ada', 4]])
      throttled.cancel(); throttled.cancel()
      assert.equal(clock.pending(), 0)
      context.run(5)
      assert.deepEqual(seen.at(-1), ['Ada', 5])
      throttled.cancel()
      const zero = throttle((value) => seen.push(value))
      zero(6); zero(7); clock.tick(0); zero(8); zero.cancel()
      assert.deepEqual(seen.slice(-2), [6, 8])
      for (const wait of [-1, NaN, Infinity]) assert.throws(() => throttle(() => {}, wait), RangeError)
      let reentrantCalls = 0
      const reentrant = throttle(() => { reentrantCalls++; reentrant() }, 1)
      reentrant()
      assert.equal(reentrantCalls, 1); reentrant.cancel()
    })
  } },
  mixedTasks: { test(m) {
    assert.deepEqual(m.dedupe([1, 2, 2, 3, 1]), [1, 2, 3])
    assert.deepEqual(m.dedupe([]), [])
    assert.deepEqual(m.countOccurrences(['a', 'b', 'a']), { a: 2, b: 1 })
    const special = m.countOccurrences(['__proto__', '__proto__', 'constructor'])
    assert.equal(special.__proto__, 2); assert.equal(special.constructor, 1)
    const records = Object.freeze([{ id: 'a', type: 'fruit' }, { id: 'b', type: 'fruit' }, { id: 'c', type: 'tech' }])
    for (const group of [m.groupByForOf, m.groupByReduce]) {
      assert.deepEqual(group(records), { fruit: [records[0], records[1]], tech: [records[2]] })
      assert.deepEqual(group([]), {})
      assert.equal(group([{ type: '__proto__' }]).__proto__.length, 1)
    }
    assert.deepEqual(m.chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]])
    assert.deepEqual(m.chunk([], 3), [])
    for (const size of [0, -1, 1.5, NaN, Infinity]) assert.throws(() => m.chunk([], size), RangeError)
    assert.deepEqual(m.intersection([1, 2, 2, 3], [2, 2, 4, 3]), [2, 3])
    assert.deepEqual(m.intersection([], [1]), [])
    assert.deepEqual(m.flattenOneLevel([1, [2, 3], [], 4]), [1, 2, 3, 4])
    const nested = [[2]]
    assert.equal(m.flattenOneLevel([nested])[0], nested[0])
    assert.deepEqual(m.keyBy(records, 'id'), { a: records[0], b: records[1], c: records[2] })
    assert.equal(m.keyBy([{ id: 'a', n: 1 }, { id: 'a', n: 2 }], 'id').a.n, 2)
    assert.equal(m.keyBy([{ id: '__proto__' }], 'id').__proto__.id, '__proto__')
    assert.deepEqual(m.invert({ a: 'x', b: 'y', c: 'x' }), { x: 'c', y: 'b' })
    assert.deepEqual(m.difference([1, 1, 2, 3, 4], [2, 4]), [1, 1, 3])
    assert.deepEqual(m.toggleInArray([1, 2, 2, 3], 2), [1, 3])
    assert.deepEqual(m.toggleInArray([1, 2, 3], 4), [1, 2, 3, 4])
    assert.deepEqual(m.toggleInArray([NaN], NaN), [])
    assert.deepEqual(m.partition([1, 2, 3, 4], (n) => n % 2 === 0), [[2, 4], [1, 3]])
    assert.deepEqual(m.partition([], () => true), [[], []])
    assert.deepEqual(m.indexBy(records, 'id'), { a: 0, b: 1, c: 2 })
    assert.deepEqual(m.indexBy([{ id: 'a' }, { id: 'a' }], 'id'), { a: 1 })
    const groups = m.groupByToMap(records, 'type')
    assert.ok(groups instanceof Map)
    assert.deepEqual([...groups], [['fruit', [records[0], records[1]]], ['tech', [records[2]]]])
    const objectKey = {}
    assert.equal(m.groupByToMap([{ key: objectKey }], 'key').get(objectKey).length, 1)
    assert.deepEqual(records.map((x) => x.id), ['a', 'b', 'c'])
  } },
}
