// FIFO linked-node queue. Empty dequeue/peek return undefined; see README.md.
// Maintain length in queue operations; callers must not assign to it.
export class Queue<T> {
  public length = 0
  enqueue(item: T): void { throw new Error('TODO: implement enqueue') }
  dequeue(): T | undefined { throw new Error('TODO: implement dequeue') }
  peek(): T | undefined { throw new Error('TODO: implement peek') }
}
