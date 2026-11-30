// Tasks: implement unscoped observers and topic-based pub/sub. See README.md.
export type Observer<Message> = {
  subscribe(callback: (message: Message) => void): () => void
  publish(message: Message): void
}
export type PubSub<Message> = {
  subscribe(topic: string, callback: (message: Message) => void): () => void
  publish(topic: string, message: Message): void
}

export function createObserver<Message>(): Observer<Message> {
  throw new Error('TODO: implement createObserver')
}

export function createPubSub<Message>(): PubSub<Message> {
  throw new Error('TODO: implement createPubSub')
}
