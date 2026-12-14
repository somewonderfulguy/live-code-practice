import assert from 'node:assert/strict'
import { withClock } from '../patterns/checks/fakeClock.mjs'

export default {
  getTypeTag: { test({ getTypeTag }) {
    const cases = [
      [42, 'Number'], ['hello', 'String'], [true, 'Boolean'],
      [1n, 'BigInt'], [Symbol('id'), 'Symbol'],
      [null, 'Null'], [undefined, 'Undefined'],
      [[], 'Array'], [{}, 'Object'], [new Date(0), 'Date'],
      [Object.create(null), 'Object'], [{ toString: () => 'custom' }, 'Object'],
      [{ [Symbol.toStringTag]: 'Custom' }, 'Custom'],
    ]
    for (const [value, expected] of cases) {
      assert.equal(getTypeTag(value), expected)
    }
  } },
  debounce: { async test({ debounce }) {
    await withClock((clock) => {
      const seen = []
      const debounced = debounce(function (value) { seen.push([this.name, value]) }, 10)
      const first = { name: 'first', run: debounced }, last = { name: 'last', run: debounced }
      first.run(1); clock.tick(5); last.run(2)
      assert.deepEqual(seen, [])
      clock.tick(9); assert.deepEqual(seen, [])
      clock.tick(1); assert.deepEqual(seen, [['last', 2]])
      first.run(3); debounced.cancel(); debounced.cancel(); clock.tick(10)
      assert.equal(seen.length, 1); assert.equal(clock.pending(), 0)
      last.run(4); clock.tick(10)
      assert.deepEqual(seen.at(-1), ['last', 4])
      const zero = debounce((value) => seen.push(value))
      zero(5); zero(6); assert.equal(seen.length, 2)
      clock.tick(0); assert.equal(seen.at(-1), 6)
      for (const wait of [-1, NaN, Infinity]) assert.throws(() => debounce(() => {}, wait), RangeError)
    })
  } },
  deepClone: { test({ deepClone }) {
    const symbol = Symbol('value')
    const original = { user: { name: 'Alice', tags: ['admin'] }, date: new Date('2026-01-01'), [symbol]: { n: 1 } }
    original.self = original
    original.shared = original.user
    const cloned = deepClone(original)
    assert.notEqual(cloned, original)
    assert.notEqual(cloned.user, original.user)
    assert.equal(cloned.self, cloned); assert.equal(cloned.shared, cloned.user)
    assert.notEqual(cloned[symbol], original[symbol])
    assert.notEqual(cloned.date, original.date)
    assert.equal(cloned.date.getTime(), original.date.getTime())
    cloned.user.name = 'Bob'; cloned.user.tags.push('new')
    assert.equal(original.user.name, 'Alice'); assert.deepEqual(original.user.tags, ['admin'])
    for (const value of [undefined, null, 1, 'x', true, 1n]) assert.equal(deepClone(value), value)
    const fn = () => {}; assert.equal(deepClone(fn), fn)
    const sparse = new Array(3); sparse[2] = 'x'
    const sparseClone = deepClone(sparse)
    assert.equal(sparseClone.length, 3); assert.equal(0 in sparseClone, false); assert.equal(sparseClone[2], 'x')
    const dict = Object.create(null); dict.a = { b: 1 }
    const dictClone = deepClone(dict)
    assert.equal(Object.getPrototypeOf(dictClone), null); assert.notEqual(dictClone.a, dict.a)
    const poison = JSON.parse('{"__proto__":{"polluted":true}}')
    const safe = deepClone(poison)
    assert.equal(Object.getPrototypeOf(safe), Object.prototype); assert.equal(safe.__proto__.polluted, true)
    assert.equal({}.polluted, undefined)
    assert.throws(() => deepClone(new Map()), TypeError)
    assert.throws(() => deepClone({ get value() { return 1 } }), TypeError)
    assert.ok(Number.isNaN(deepClone(new Date(NaN)).getTime()))
  } },
  deepEqual: { test({ deepEqual }) {
    assert.equal(deepEqual([1, 2, { a: 'c' }, ['n']], [1, 2, { a: 'c' }, ['n']]), true)
    assert.equal(deepEqual(1, 2), false)
    assert.equal(deepEqual(NaN, NaN), true)
    assert.equal(deepEqual(0, -0), false)
    assert.equal(deepEqual({ x: undefined }, {}), false)
    assert.equal(deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 }), true)
    assert.equal(deepEqual([1, 2], [2, 1]), false)
    assert.equal(deepEqual(new Array(1), [undefined]), false)
    assert.equal(deepEqual(new Date(100), new Date(100)), true)
    assert.equal(deepEqual(new Date(100), new Date(200)), false)
    assert.equal(deepEqual(new Date(NaN), new Date(NaN)), true)
    const a = { n: 1 }, b = { n: 1 }
    a.self = a; b.self = b
    assert.equal(deepEqual(a, b), true)
    b.n = 2; assert.equal(deepEqual(a, b), false)
    const symbol = Symbol('a')
    assert.equal(deepEqual({ [symbol]: [1] }, { [symbol]: [1] }), true)
    assert.equal(deepEqual({ [symbol]: 1 }, {}), false)
    assert.equal(deepEqual(Object.create(null), {}), false)
    const fn = () => {}
    assert.equal(deepEqual(fn, fn), true); assert.equal(deepEqual(() => {}, () => {}), false)
    const map = new Map(); assert.equal(deepEqual(map, map), true)
    assert.equal(deepEqual(new Map(), new Map()), false)
    const shared = { x: 1 }
    assert.equal(deepEqual({ a: shared, b: shared }, { a: { x: 1 }, b: { x: 1 } }), true)
  } },
}
