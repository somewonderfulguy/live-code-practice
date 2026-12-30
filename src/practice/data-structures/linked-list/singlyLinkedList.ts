/**
 * Store a sequence in linked nodes, each pointing only to its successor.
 * Start empty. Maintain head, tail and `length` after every change. Clear
 * both pointers when the last node leaves.
 *
 * - `prepend` adds an item at the front and `append` adds one at the end.
 *   `insertAt(item, idx)` inserts before the item at `idx`. Inserting at
 *   `length` appends.
 * - `get(idx)` reads an item. `removeAt(idx)` removes and returns it. Both
 *   accept only integer indices from 0 through `length - 1`.
 * - Ignore invalid insertions. Invalid reads and removals return `undefined`
 *   without changing the list.
 * - `remove(item)` removes and returns the first strictly equal (`===`) value.
 *   A miss returns `undefined` without changing the list. Objects match by
 *   identity and `NaN` never matches itself.
 * - Support falsy values. Removing a stored `undefined` decreases `length`.
 *
 * @example
 * ```ts
 * const list = new SinglyLinkedList<number>()
 * list.append(3)
 * list.prepend(1)
 * list.insertAt(2, 1) // [1, 2, 3]
 * list.append(2)      // [1, 2, 3, 2]
 * list.remove(2)      // 2, leaving [1, 3, 2]
 * list.get(1)         // 3
 * list.removeAt(2)    // 2, leaving [1, 3]
 * list.removeAt(2)    // undefined
 * list.length         // 2
 * ```
 *
 * @remarks
 * Aim for O(1) prepend, append and head removal. Reading index i takes
 * O(i + 1). Interior insertion, removal by value and tail removal take
 * O(n) worst case. Use O(n) storage. Callers only read `length`.
 */
export class SinglyLinkedList<T> {
  public length = 0
  prepend(item: T): void { throw new Error('TODO: implement prepend') }
  append(item: T): void { throw new Error('TODO: implement append') }
  insertAt(item: T, idx: number): void { throw new Error('TODO: implement insertAt') }
  get(idx: number): T | undefined { throw new Error('TODO: implement get') }
  remove(item: T): T | undefined { throw new Error('TODO: implement remove') }
  removeAt(idx: number): T | undefined { throw new Error('TODO: implement removeAt') }
}

// Check your work with `node src/practice/check.mjs practice data-structures/linked-list/singlyLinkedList`.
