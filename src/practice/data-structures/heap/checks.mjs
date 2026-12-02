import assert from 'node:assert/strict'

// Compare numbers by numeric equality; -0 and +0 have no promised tie order.
function sameNumber(actual, expected, label) {
  assert.ok(actual === expected, label ?? ('Expected ' + expected + ', received ' + actual))
}

export default {
  test({ MinHeap }) {
    const heap = new MinHeap()
    assert.equal(heap.size, 0)
    assert.equal(heap.peek(), undefined)
    assert.equal(heap.pop(), undefined)
    assert.equal(heap.size, 0)

    const input = [5, -2, 0, 5, 3, -2, -0, 8, 1]
    const model = []
    for (const value of input) {
      assert.equal(heap.push(value), undefined)
      model.push(value)
      model.sort((a, b) => a - b)
      sameNumber(heap.peek(), model[0])
      assert.equal(heap.size, model.length)
    }
    while (model.length) {
      sameNumber(heap.pop(), model.shift())
      assert.equal(heap.size, model.length)
      sameNumber(heap.peek(), model[0])
    }
    assert.equal(heap.pop(), undefined)

    const other = new MinHeap()
    heap.push(7)
    other.push(-10)
    assert.equal(heap.size, 1)
    assert.equal(other.size, 1)
    sameNumber(heap.pop(), 7)
    sameNumber(other.peek(), -10)
    sameNumber(other.pop(), -10)
    assert.equal(other.pop(), undefined)

    // Interleave updates and removals, checking only the public API.
    let seed = 12345
    const next = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return seed
    }
    for (let step = 0; step < 500; step++) {
      if (model.length === 0 || next() % 10 < 7) {
        const value = (next() % 201) - 100
        heap.push(value)
        model.push(value)
        model.sort((a, b) => a - b)
      } else {
        sameNumber(heap.pop(), model.shift())
      }
      assert.equal(heap.size, model.length)
      sameNumber(heap.peek(), model[0])
    }
    while (model.length) {
      sameNumber(heap.pop(), model.shift())
      assert.equal(heap.size, model.length)
    }
    assert.equal(heap.peek(), undefined)
    assert.equal(heap.pop(), undefined)
    heap.push(4)
    sameNumber(heap.peek(), 4)
    sameNumber(heap.pop(), 4)
  },
}
