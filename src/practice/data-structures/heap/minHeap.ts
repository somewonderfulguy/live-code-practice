/**
 * Build a binary min-heap that always exposes its smallest number. Use an
 * array and keep every parent less than or equal to both children. Do not
 * call native sort.
 *
 * - Each instance starts empty. `size` reports how many values it contains.
 * - `push(value)` adds one finite number. Accept negatives, zeros and
 *   duplicates. Treat +0 and -0 as equal. Ties can come out in any order.
 * - `peek()` returns the minimum without changing the heap. `pop()` removes
 *   and returns a single minimum.
 * - Both methods return `undefined` on an empty heap. Keep the heap reusable
 *   after removing the last value.
 *
 * @example
 * ```ts
 * const heap = new MinHeap()
 * heap.push(5)
 * heap.push(-2)
 * heap.push(5)
 * heap.peek() // -2
 * heap.size   // 3
 * heap.pop()  // -2
 * heap.pop()  // 5
 * heap.pop()  // 5
 * heap.pop()  // undefined
 * heap.size   // 0
 * ```
 *
 * @remarks
 * Aim for O(log n) push and pop, O(1) peek and size, and O(n) storage.
 */
export class MinHeap {
  get size(): number {
    throw new Error('TODO: implement MinHeap.size')
  }

  push(_value: number): void {
    throw new Error('TODO: implement MinHeap.push')
  }

  peek(): number | undefined {
    throw new Error('TODO: implement MinHeap.peek')
  }

  pop(): number | undefined {
    throw new Error('TODO: implement MinHeap.pop')
  }
}

// Check your work with `node src/practice/check.mjs practice data-structures/heap/minHeap`.
