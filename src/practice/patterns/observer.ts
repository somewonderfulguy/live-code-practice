export type Observer<Message> = {
  subscribe(callback: (message: Message) => void): () => void
  publish(message: Message): void
}
export type PubSub<Message> = {
  subscribe(topic: string, callback: (message: Message) => void): () => void
  publish(topic: string, message: Message): void
}

/**
 * Create a synchronous message stream. `subscribe(callback)` registers a
 * listener and returns a function that removes it. `publish(message)` calls
 * listeners in subscription order.
 *
 * - Register the same callback only once. Repeated unsubscription is harmless.
 * - Use the list of listeners present when publication starts. Changes made by
 *   a listener take effect on the next publication.
 * - Publishing with no listeners does nothing. If a listener throws, propagate
 *   the error immediately and stop that publication.
 *
 * @example
 * ```ts
 * const news = createObserver<string>()
 * const seen: string[] = []
 * const record = (value: string) => seen.push(value)
 * const stop = news.subscribe(record)
 * news.subscribe(record)
 * news.publish('one')
 * stop()
 * stop()
 * news.publish('two')
 * seen // ['one']
 * ```
 *
 * @remarks
 * Aim for expected O(1) subscription and removal. Publishing to s listeners
 * takes O(s) time plus callback work and O(s) snapshot space.
 */
export function createObserver<Message>(): Observer<Message> {
  throw new Error('TODO: implement createObserver')
}

/**
 * Give each string topic its own independent set of listeners. Apply the
 * same ordering, duplicate, snapshot, unsubscribe and error rules as
 * `createObserver` within each topic.
 *
 * - Send messages only to listeners of the specified topic. Ignore unknown
 *   topics. The same callback can subscribe independently to several topics.
 * - Remove a topic when it loses its last listener. An old unsubscribe
 *   function must leave a later recreation of that topic intact.
 *
 * @example
 * ```ts
 * const events = createPubSub<number>()
 * const seen: number[] = []
 * const record = (id: number) => seen.push(id)
 * const stop = events.subscribe('created', record)
 * events.subscribe('deleted', record)
 * events.publish('created', 1)
 * stop()
 * events.publish('created', 2)
 * events.publish('deleted', 3)
 * seen // [1, 3]
 * ```
 *
 * @remarks
 * Aim for expected O(1) subscription and removal. Publication costs O(s) time
 * plus callback work and O(s) space for s listeners of the selected topic.
 */
export function createPubSub<Message>(): PubSub<Message> {
  throw new Error('TODO: implement createPubSub')
}

// Check both functions with `node src/practice/check.mjs practice patterns/observer`.
