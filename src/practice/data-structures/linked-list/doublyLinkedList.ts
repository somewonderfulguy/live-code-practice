/**
 * Build a list whose nodes link to both their predecessor and successor.
 * Start empty. Keep the links consistent in both directions and maintain
 * head, tail and `length`. Clear both ends on the final removal.
 *
 * - `prepend` adds at the front and `append` adds at the end. Insert before
 *   index `idx` with `insertAt(item, idx)`. Accept integers from 0 through
 *   `length`, where `length` means append. Ignore invalid insertions.
 * - `get(idx)` reads a value. `removeAt(idx)` removes and returns a value.
 *   Both accept integer indices from 0 through `length - 1`. Return
 *   `undefined` for an invalid index without changing the list.
 * - `remove(item)` removes and returns the first strictly equal (`===`) value
 *   from the head. If missing, return `undefined` and leave the list unchanged.
 *   Objects match by identity and `NaN` never matches itself.
 * - Allow falsy values. Removing a stored `undefined` decreases `length`.
 *
 * @example
 * ```ts
 * const list = new DoublyLinkedList<string>()
 * list.prepend('a')
 * list.insertAt('c', list.length) // ['a', 'c']
 * list.insertAt('b', 1)           // ['a', 'b', 'c']
 * list.remove('b')                // 'b', leaving ['a', 'c']
 * list.removeAt(list.length - 1)  // 'c'
 * list.get(0)                     // 'a'
 * list.removeAt(0)                // 'a'
 * list.append('d')                // ['d']
 * list.length                     // 1
 * ```
 *
 * @remarks
 * Aim for O(1) insertion and indexed removal at either end. Traverse from the
 * nearer end to access index i in O(min(i + 1, n - i)). Searching by value
 * takes O(n) worst case. Use O(n) storage. Callers only read `length`.
 */
export class DoublyLinkedList<T> {
  public length = 0
  prepend(item: T): void { throw new Error('TODO: implement prepend') }
  append(item: T): void { throw new Error('TODO: implement append') }
  insertAt(item: T, idx: number): void { throw new Error('TODO: implement insertAt') }
  get(idx: number): T | undefined { throw new Error('TODO: implement get') }
  remove(item: T): T | undefined { throw new Error('TODO: implement remove') }
  removeAt(idx: number): T | undefined { throw new Error('TODO: implement removeAt') }
}

// Check your work with `node src/practice/check.mjs practice data-structures/linked-list/doublyLinkedList`.
