// Build a node-based list with head/tail pointers. See README.md for index rules.
// length is maintained by list operations; callers must not assign to it.
export class DoublyLinkedList<T> {
  public length = 0
  prepend(item: T): void { throw new Error('TODO: implement prepend') }
  append(item: T): void { throw new Error('TODO: implement append') }
  insertAt(item: T, idx: number): void { throw new Error('TODO: implement insertAt') }
  get(idx: number): T | undefined { throw new Error('TODO: implement get') }
  remove(item: T): T | undefined { throw new Error('TODO: implement remove') }
  removeAt(idx: number): T | undefined { throw new Error('TODO: implement removeAt') }
}
