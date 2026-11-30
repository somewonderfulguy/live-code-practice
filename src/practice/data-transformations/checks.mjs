import assert from 'node:assert/strict'

function deepFreeze(value) {
  if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const child of Object.values(value)) deepFreeze(child)
    Object.freeze(value)
  }
  return value
}

const users = () => deepFreeze([
  { id: 1, name: 'Ada', email: 'a@example.com' },
  { id: 2, name: 'Lin', email: 'l@example.com' },
  { id: 1, name: 'Ada duplicate', email: 'other@example.com' },
])

export default {
  mergeUsersWithProfiles: {
    test: async ({ mergeUsersWithProfiles: run }) => {
      const input = users()
      const profiles = deepFreeze([
        { userId: 1, city: 'Old', isActive: false },
        { userId: 99, city: 'Orphan', isActive: true },
        { userId: 1, city: 'Kyiv', isActive: true },
      ])
      const result = run(input, profiles)
      assert.deepEqual(result, [
        { ...input[0], profile: profiles[2] },
        { ...input[1], profile: null },
        { ...input[2], profile: profiles[2] },
      ])
      assert.notEqual(result, input)
      assert.notEqual(result[0], input[0])
      assert.notEqual(result[0].profile, profiles[2])
      assert.deepEqual(run([], profiles), [])
      assert.ok(run(input, []).every((row) => row.profile === null))
    },
  },
  buildUserPaymentsSummary: {
    test: async ({ buildUserPaymentsSummary: run }) => {
      const input = deepFreeze([
        { id: 1, userId: 7, amount: 100, status: 'paid' },
        { id: 1, userId: 7, amount: -20, status: 'paid' },
        { id: 2, userId: 7, amount: 999, status: 'failed' },
        { id: 3, userId: 8, amount: 12, status: 'failed' },
        { id: 4, userId: 9, amount: 0, status: 'paid' },
      ])
      assert.deepEqual(run(input), {
        7: { paymentsCount: 3, totalPaid: 80 },
        8: { paymentsCount: 1, totalPaid: 0 },
        9: { paymentsCount: 1, totalPaid: 0 },
      })
      assert.deepEqual(run([]), {})
    },
  },
  uniqueByEmail: {
    test: async ({ uniqueByEmail: run, uniqueBy }) => {
      const input = deepFreeze([
        { id: 1, name: 'Ada', email: ' ADA@example.com ' },
        { id: 2, name: 'New Ada', email: 'ada@example.com' },
        { id: 3, name: 'Lin', email: 'lin@example.com' },
        { id: 4, name: 'Blank', email: '  ' },
        { id: 5, name: 'Blank again', email: '' },
      ])
      const result = run(input)
      assert.deepEqual(result.map((item) => item.id), [1, 3, 4])
      assert.equal(result[0], input[0])
      assert.equal(result[0].email, ' ADA@example.com ')
      assert.equal(uniqueBy(input, 'email').length, 5, 'generic version uses exact values')
      const grouped = Object.freeze([{ id: 1, group: 'a' }, { id: 2, group: 'a' }, { id: 3, group: 'b' }])
      assert.deepEqual(uniqueBy(grouped, 'group'), [grouped[0], grouped[2]])
      assert.equal(uniqueBy(grouped, 'group')[0], grouped[0])
      assert.deepEqual(uniqueBy([{ id: 1, group: undefined }, { id: 2 }, { id: 3, group: 'x' }], 'group').map(item => item.id), [1, 3])
      assert.deepEqual(uniqueBy([], 'id'), [])
      assert.deepEqual(run([]), [])
      assert.notEqual(result, input)
    },
  },
  sortUsers: {
    test: async ({ sortUsers, sortUsersByDate }) => {
      const input = deepFreeze([
        { id: 1, name: 'Bob', score: 10, createdAt: '2026-01-01T00:00:00Z' },
        { id: 2, name: 'Ada', score: 10, createdAt: '2026-01-02T00:00:00Z' },
        { id: 3, name: 'Ada', score: 10, createdAt: '2026-01-02T01:00:00+01:00' },
        { id: 4, name: 'Zoe', score: 20, createdAt: '2025-12-01T00:00:00Z' },
        { id: 5, name: 'adam', score: 10, createdAt: '2026-01-03T00:00:00Z' },
      ])
      assert.deepEqual(sortUsers(input).map((user) => user.id), [4, 2, 3, 1, 5])
      assert.deepEqual(sortUsersByDate(input).map((user) => user.id), [5, 2, 3, 1, 4])
      assert.equal(sortUsers(input)[0], input[3])
      assert.notEqual(sortUsers(input), input)
      assert.deepEqual(sortUsers([]), [])
      assert.deepEqual(sortUsersByDate([]), [])
      assert.throws(() => sortUsersByDate([{ ...input[0], createdAt: 'not-a-date' }]), RangeError)
    },
  },
  findUsersWithoutOrders: {
    test: async ({ findUsersWithoutOrders: run }) => {
      const input = users()
      const orders = deepFreeze([
        { id: 1, userId: 1, total: 1 },
        { id: 1, userId: 1, total: 9 },
        { id: 2, userId: 99, total: 5 },
      ])
      assert.deepEqual(run(input, orders), [input[1]])
      assert.equal(run(input, orders)[0], input[1])
      assert.deepEqual(run(input, []), input)
      assert.notEqual(run(input, []), input)
      assert.deepEqual(run([], orders), [])
    },
  },
  findUsersWithPosts: {
    test: async ({ findUsersWithPosts: run }) => {
      const input = users()
      const posts = deepFreeze([
        { id: 1, user_id: 1, text: 'one' },
        { id: 2, user_id: 1, text: 'two' },
        { id: 3, user_id: 99, text: 'orphan' },
      ])
      assert.deepEqual(run(input, posts), [input[0], input[2]])
      assert.equal(run(input, posts)[0], input[0])
      assert.deepEqual(run(input, []), [])
      assert.deepEqual(run([], posts), [])
    },
  },
  countOrdersByStatus: {
    test: async ({ countOrdersByStatus, countBy }) => {
      const input = deepFreeze([
        { id: 1, status: 'paid' },
        { id: 1, status: 'paid' },
        { id: 2, status: 'failed' },
      ])
      assert.deepEqual(countOrdersByStatus(input), { paid: 2, pending: 0, failed: 1 })
      assert.deepEqual(countOrdersByStatus([]), { paid: 0, pending: 0, failed: 0 })
      assert.deepEqual(countBy(input, 'status'), { paid: 2, failed: 1 })
      assert.deepEqual(countBy([], 'status'), {})
      const tricky = countBy([{ key: '__proto__' }, { key: 'constructor' }, { key: '__proto__' }], 'key')
      assert.deepEqual(tricky, Object.fromEntries([['__proto__', 2], ['constructor', 1]]))
      assert.equal(Object.getPrototypeOf(tricky), Object.prototype)
      assert.equal(Object.hasOwn(tricky, '__proto__'), true)
    },
  },
  dedupeBy: {
    test: async ({ dedupeBy: run }) => {
      const first = Symbol('same')
      const second = Symbol('same')
      const input = deepFreeze([
        { id: 1, key: first }, { id: 2, key: first }, { id: 3, key: second },
      ])
      let calls = 0
      const result = run(input, (item) => { calls += 1; return item.key })
      assert.deepEqual(result.map((item) => item.id), [1, 3])
      assert.equal(calls, input.length)
      assert.equal(result[0], input[0])
      assert.deepEqual(run([0, 0, 1, -0, NaN, NaN], (value) => value), [0, 1, NaN])
      assert.deepEqual(run([], (value) => value), [])
      const error = new Error('selector')
      assert.throws(() => run([1], () => { throw error }), (reason) => reason === error)
    },
  },
  normalize: {
    test: async ({ normalize, normalizeTwo }) => {
      const input = deepFreeze([{ id: 7, name: 'Old' }, { id: 2, name: 'Lin' }, { id: 7, name: 'New' }])
      for (const run of [normalize, normalizeTwo]) {
        const result = run(input)
        assert.deepEqual(result, { entities: { 2: input[1], 7: input[2] }, byId: [7, 2] })
        assert.equal(result.entities[7], input[2])
        assert.deepEqual(run([]), { entities: {}, byId: [] })
      }
    },
  },
  buildUserDetails: {
    test: async ({ buildUserDetails: run }) => {
      const input = deepFreeze([{ id: 1, name: 'Ada' }, { id: 2, name: 'Lin' }, { id: 1, name: 'Ada again' }])
      const profiles = deepFreeze([{ userId: 1, city: 'Old' }, { userId: 1, city: 'Kyiv' }, { userId: 99, city: 'Orphan' }])
      const orders = deepFreeze([
        { id: 1, userId: 1, total: 100, status: 'paid' },
        { id: 1, userId: 1, total: 50, status: 'failed' },
        { id: 2, userId: 1, total: -20, status: 'paid' },
        { id: 3, userId: 99, total: 500, status: 'paid' },
      ])
      const result = run(input, profiles, orders)
      assert.deepEqual(result, [
        { ...input[0], profile: profiles[1], orders: orders.slice(0, 3), totalPaid: 80 },
        { ...input[1], profile: null, orders: [], totalPaid: 0 },
        { ...input[2], profile: profiles[1], orders: orders.slice(0, 3), totalPaid: 80 },
      ])
      assert.notEqual(result[0], input[0])
      assert.notEqual(result[0].profile, profiles[1])
      assert.notEqual(result[0].orders[0], orders[0])
      assert.notEqual(result[0].orders, result[2].orders)
      assert.deepEqual(run([], profiles, orders), [])
      const emptyGroups = run(input, [], [])
      assert.ok(emptyGroups.every((row) => row.profile === null && row.totalPaid === 0 && row.orders.length === 0))
      assert.notEqual(emptyGroups[0].orders, emptyGroups[1].orders)
    },
  },
  filterProducts: {
    test: async ({ filterProducts: run }) => {
      const input = deepFreeze([
        { id: 1, title: 'React Guide', category: 'books', price: 30, rating: 4.8, inStock: true },
        { id: 2, title: 'Keyboard', category: 'tech', price: 120, rating: 4.6, inStock: false },
        { id: 3, title: 'TypeScript Guide', category: 'books', price: 40, rating: 4.9, inStock: true },
        { id: 4, title: 'Another Book', category: 'books', price: 30, rating: 4.8, inStock: false },
      ])
      const ids = (result) => result.map((product) => product.id)
      assert.deepEqual(ids(run(input, { query: ' GUIDE ', category: 'books', minPrice: 30, maxPrice: 40, inStockOnly: true, sortBy: 'rating', sortDirection: 'desc' })), [3, 1])
      assert.deepEqual(ids(run(input, { sortBy: 'price' })), [1, 4, 3, 2])
      assert.deepEqual(ids(run(input, { sortBy: 'title' })), [4, 2, 1, 3])
      assert.deepEqual(ids(run(input, { query: ' ', inStockOnly: false, sortDirection: 'desc' })), [1, 2, 3, 4])
      assert.deepEqual(run(input, { minPrice: 90, maxPrice: 10 }), [])
      assert.deepEqual(run([], {}), [])
      assert.equal(run(input, {})[0], input[0])
      assert.notEqual(run(input, {}), input)
      for (const value of [NaN, Infinity, -Infinity]) {
        assert.throws(() => run([], { minPrice: value }), RangeError)
        assert.throws(() => run(input, { maxPrice: value }), RangeError)
      }
    },
  },
  paginate: {
    test: async ({ paginate: run }) => {
      const input = deepFreeze([1, 2, 3, 4, 5])
      assert.deepEqual(run(input, 2, 2), { items: [3, 4], page: 2, pageSize: 2, totalItems: 5, totalPages: 3, hasNextPage: true, hasPrevPage: true })
      assert.deepEqual(run(input, 0, 2), { items: [1, 2], page: 1, pageSize: 2, totalItems: 5, totalPages: 3, hasNextPage: true, hasPrevPage: false })
      assert.deepEqual(run(input, 99, 2), { items: [], page: 99, pageSize: 2, totalItems: 5, totalPages: 3, hasNextPage: false, hasPrevPage: true })
      assert.deepEqual(run([], 99, 2), { items: [], page: 99, pageSize: 2, totalItems: 0, totalPages: 0, hasNextPage: false, hasPrevPage: false })
      assert.deepEqual(run(input, 3, 2).items, [5])
      assert.notEqual(run(input, 1, 99).items, input)
      for (const value of [NaN, Infinity, -Infinity, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
        assert.throws(() => run(input, value, 2), RangeError)
        assert.throws(() => run(input, 1, value), RangeError)
      }
      for (const value of [0, -1]) assert.throws(() => run(input, 1, value), RangeError)
    },
  },
  collectIds: {
    test: async ({ collectIdsDFS, collectIdsBFS }) => {
      const forest = deepFreeze([
        { id: 'a', children: [{ id: 'a1' }, { id: 'a2', children: [{ id: 'a2-1' }] }] },
        { id: 'b', children: [{ id: 'b1' }] },
      ])
      assert.deepEqual(collectIdsDFS(forest), ['a', 'a1', 'a2', 'a2-1', 'b', 'b1'])
      assert.deepEqual(collectIdsBFS(forest), ['a', 'b', 'a1', 'a2', 'b1', 'a2-1'])
      for (const run of [collectIdsDFS, collectIdsBFS]) {
        assert.deepEqual(run([]), [])
        assert.deepEqual(run(deepFreeze([{ id: 'same', children: [] }, { id: 'same' }])), ['same', 'same'])
      }
    },
  },
}
