type Node<T> = { value: T; prev: Node<T> | undefined; next: Node<T> | undefined }
export class DoublyLinkedList<T> {
  public length = 0
  private head: Node<T> | undefined
  private tail: Node<T> | undefined

  prepend(item: T): void {
    const node: Node<T> = { value: item, prev: undefined, next: this.head }
    if (this.head) this.head.prev = node
    else this.tail = node
    this.head = node
    this.length++
  }
  append(item: T): void {
    const node: Node<T> = { value: item, prev: this.tail, next: undefined }
    if (this.tail) this.tail.next = node
    else this.head = node
    this.tail = node
    this.length++
  }
  insertAt(item: T, idx: number): void {
    if (!Number.isInteger(idx) || idx < 0 || idx > this.length) return
    if (idx === 0) return this.prepend(item)
    if (idx === this.length) return this.append(item)
    const next = this.nodeAt(idx)!
    const previous = next.prev!
    const node: Node<T> = { value: item, prev: previous, next }
    previous.next = node
    next.prev = node
    this.length++
  }
  get(idx: number): T | undefined { return this.nodeAt(idx)?.value }
  remove(item: T): T | undefined {
    let node = this.head
    while (node && node.value !== item) node = node.next
    return node ? this.detach(node) : undefined
  }
  removeAt(idx: number): T | undefined {
    const node = this.nodeAt(idx)
    return node ? this.detach(node) : undefined
  }
  private detach(node: Node<T>): T {
    if (node.prev) node.prev.next = node.next
    else this.head = node.next
    if (node.next) node.next.prev = node.prev
    else this.tail = node.prev
    this.length--
    return node.value
  }
  private nodeAt(idx: number): Node<T> | undefined {
    if (!Number.isInteger(idx) || idx < 0 || idx >= this.length) return undefined
    if (idx < this.length / 2) {
      let node = this.head
      for (let i = 0; i < idx; i++) node = node!.next
      return node
    }
    let node = this.tail
    for (let i = this.length - 1; i > idx; i--) node = node!.prev
    return node
  }
}
