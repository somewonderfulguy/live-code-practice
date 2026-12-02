import assert from 'node:assert/strict'

export default {
  test({ mergeSort }) {
    const ascending = (left, right) => left - right
    const empty = Object.freeze([])
    const emptyResult = mergeSort(empty, ascending)
    assert.deepEqual(emptyResult, [])
    assert.notEqual(emptyResult, empty)

    const singleton = Object.freeze([7])
    const singletonResult = mergeSort(singleton, () => { throw new Error('No comparison needed') })
    assert.deepEqual(singletonResult, [7])
    assert.notEqual(singletonResult, singleton)

    const input = Object.freeze([4, -2, 0, 4, 1, -5, 0])
    const actual = mergeSort(input, ascending)
    assert.deepEqual(actual, [-5, -2, 0, 0, 1, 4, 4])
    assert.notEqual(actual, input)
    assert.deepEqual(input, [4, -2, 0, 4, 1, -5, 0])
    assert.deepEqual(mergeSort(input, (a, b) => b - a), [4, 4, 1, 0, 0, -2, -5])

    const records = Object.freeze([
      Object.freeze({ group: 2, id: 'a' }),
      Object.freeze({ group: 1, id: 'b' }),
      Object.freeze({ group: 2, id: 'c' }),
      Object.freeze({ group: 1, id: 'd' }),
      Object.freeze({ group: 2, id: 'e' }),
    ])
    const sorted = mergeSort(records, (a, b) => a.group - b.group)
    const expected = [records[1], records[3], records[0], records[2], records[4]]
    assert.deepEqual(sorted.map((record) => record.id), ['b', 'd', 'a', 'c', 'e'])
    expected.forEach((record, index) => assert.equal(sorted[index], record))
    const equal = mergeSort(records, () => 0)
    assert.notEqual(equal, records)
    equal.forEach((record, index) => assert.equal(record, records[index]))

    const failure = new Error('comparison failed')
    assert.throws(() => mergeSort(Object.freeze([3, 2, 1]), () => { throw failure }), (error) => error === failure)

    // A model is used only in the check; the exercise may not use native sort.
    let seed = 17
    const next = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return seed
    }
    for (let length = 0; length <= 32; length++) {
      for (let sample = 0; sample < 4; sample++) {
        const values = Object.freeze(Array.from({ length }, () => (next() % 41) - 20))
        assert.deepEqual(mergeSort(values, ascending), [...values].sort(ascending))
      }
    }

    // Loose growth bound rejects quadratic comparison-based sorting.
    const length = 512
    const reversed = Object.freeze(Array.from({ length }, (_, index) => length - index))
    let comparisons = 0
    const ordered = mergeSort(reversed, (a, b) => { comparisons++; return a - b })
    assert.deepEqual(ordered, Array.from({ length }, (_, index) => index + 1))
    assert.ok(comparisons <= 8 * length * Math.ceil(Math.log2(length)), 'Use O(n log n), not quadratic sorting')
  },
}
