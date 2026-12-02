# Numeric Min Heap

A min-heap keeps its smallest value at the root while supporting incremental
insertion and removal. Use it as a **P2, Medium follow-up** after the current
core algorithm practice. This task covers one compact binary heap, not heap
sort, arbitrary-key updates or a full priority-queue library.

| Starter | Reference | Public API |
| --- | --- | --- |
| [minHeap.ts](minHeap.ts) | [minHeap.resolved.ts](minHeap.resolved.ts) | MinHeap, size, push, peek, pop |

## Contract

Implement `new MinHeap()` with no constructor arguments. Each instance starts
empty and owns independent state. Values are finite numbers; validating
arbitrary input, NaN and infinities is outside this exercise's contract.

- `push(value): void` adds one value. Accept negatives, zero and duplicates.
- `peek(): number | undefined` returns the current minimum without removing it.
- `pop(): number | undefined` removes and returns one current minimum.
- `size` is a getter reporting the number of currently stored values.
- Empty peek/pop return undefined. Repeated empty pops remain harmless.
- Removing all values does not prevent later reuse.
- Equal values have no insertion-order guarantee; -0 and +0 compare as equal.

```ts
const heap = new MinHeap()
heap.push(5)
heap.push(-2)
heap.push(5)
heap.size   // 3
heap.peek() // -2, size is still 3
heap.pop()  // -2
heap.pop()  // 5
heap.pop()  // 5
heap.pop()  // undefined
```

Use an array-backed binary heap. For index i, the children are at 2i + 1 and
2i + 2; a non-root node's parent is at floor((i - 1) / 2). Preserve the invariant
that every parent is less than or equal to its children. The array is not
globally sorted. Do not call native sort to implement push or pop.

Target O(log n) push/pop, O(1) peek/size and O(n) retained storage. Insertion
repairs one path upward; removal repairs one path downward. Explain why repeated
minimum extraction differs from maintaining a fully sorted array.

## Practice and Checks

Run from the repository root after installing its existing dependencies:

```bash
node src/practice/check.mjs practice data-structures/heap/minHeap
node src/practice/check.mjs reference data-structures/heap/minHeap
```

The starter intentionally throws TODO errors. Implement it before comparing with
the reference. Checks cover duplicates, negatives, zeros, empty boundaries,
instance independence, reuse and deterministic mixed operations against a
simple sorted-array model. They inspect the public API rather than the internal
array. A passing reference check validates the answer key, not personal mastery.
