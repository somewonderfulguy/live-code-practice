/**
 * Build a first-in, first-out queue using linked nodes with head and tail
 * pointers. Start empty and maintain `length` as items enter and leave.
 *
 * - `enqueue(item)` appends to the back. `peek()` reads the oldest item
 *   without removing it. `dequeue()` removes and returns that oldest item.
 * - On an empty queue, both `peek` and `dequeue` return `undefined` and leave
 *   the length at zero. Clear both pointers after the final removal so the
 *   queue can be reused.
 * - Preserve object identity and accept falsy values, including `undefined`.
 *   Removing a stored `undefined` still decreases the length.
 *
 * @example
 * ```ts
 * const queue = new Queue<string | undefined>()
 * queue.enqueue('a')
 * queue.enqueue(undefined)
 * queue.peek()    // 'a'
 * queue.length    // 2
 * queue.dequeue() // 'a'
 * queue.dequeue() // undefined, removes the second item
 * queue.dequeue() // undefined, already empty
 * queue.length    // 0
 * queue.enqueue('b')
 * queue.peek()    // 'b'
 * ```
 *
 * @remarks
 * Aim for O(1) per operation and O(n) space. Callers only read `length`.
 */
export class Queue<T> {
  public length = 0
  enqueue(item: T): void { throw new Error('TODO: implement enqueue') }
  dequeue(): T | undefined { throw new Error('TODO: implement dequeue') }
  peek(): T | undefined { throw new Error('TODO: implement peek') }
}

// Check your work with `node src/practice/check.mjs practice data-structures/queue/queue`.
