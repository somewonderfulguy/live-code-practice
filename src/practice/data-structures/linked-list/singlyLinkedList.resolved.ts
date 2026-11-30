type Node<T> = { value: T; next: Node<T> | undefined }
export class SinglyLinkedList<T> {
  public length = 0
  private head: Node<T> | undefined
  private tail: Node<T> | undefined

  prepend(item: T): void {
    const node: Node<T> = { value: item, next: this.head }
    this.head = node
    if (!this.tail) this.tail = node
    this.length++
  }
  append(item: T): void {
    const node: Node<T> = { value: item, next: undefined }
    if (this.tail) this.tail.next = node
    else this.head = node
    this.tail = node
    this.length++
  }
  insertAt(item: T, idx: number): void {
    if (!Number.isInteger(idx) || idx < 0 || idx > this.length) return
    if (idx === 0) return this.prepend(item)
    if (idx === this.length) return this.append(item)
    const previous = this.nodeAt(idx - 1)!
    previous.next = { value: item, next: previous.next }
    this.length++
  }
  get(idx: number): T | undefined { return this.nodeAt(idx)?.value }
  remove(item: T): T | undefined {
    let node = this.head
    let index = 0
    while (node) {
      if (node.value === item) return this.removeAt(index)
      node = node.next
      index++
    }
    return undefined
  }
  removeAt(idx: number): T | undefined {
    if (!Number.isInteger(idx) || idx < 0 || idx >= this.length) return undefined
    let removed: Node<T>
    if (idx === 0) {
      removed = this.head!
      this.head = removed.next
      if (!this.head) this.tail = undefined
    } else {
      const previous = this.nodeAt(idx - 1)!
      removed = previous.next!
      previous.next = removed.next
      if (removed === this.tail) this.tail = previous
    }
    this.length--
    return removed.value
  }
  private nodeAt(idx: number): Node<T> | undefined {
    if (!Number.isInteger(idx) || idx < 0 || idx >= this.length) return undefined
    let node = this.head
    for (let i = 0; i < idx; i++) node = node!.next
    return node
  }
}
