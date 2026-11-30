export type Observer<Message> = {
  subscribe(callback: (message: Message) => void): () => void
  publish(message: Message): void
}
export type PubSub<Message> = {
  subscribe(topic: string, callback: (message: Message) => void): () => void
  publish(topic: string, message: Message): void
}

export function createObserver<Message>(): Observer<Message> {
  const callbacks = new Set<(message: Message) => void>()
  return {
    subscribe(callback) {
      callbacks.add(callback)
      return () => { callbacks.delete(callback) }
    },
    publish(message) {
      // Changes during delivery affect the next publication.
      for (const callback of [...callbacks]) callback(message)
    },
  }
}

export function createPubSub<Message>(): PubSub<Message> {
  const topics = new Map<string, Set<(message: Message) => void>>()
  return {
    subscribe(topic, callback) {
      let callbacks = topics.get(topic)
      if (!callbacks) {
        callbacks = new Set()
        topics.set(topic, callbacks)
      }
      const subscribers = callbacks
      subscribers.add(callback)
      return () => {
        subscribers.delete(callback)
        if (subscribers.size === 0 && topics.get(topic) === subscribers) {
          topics.delete(topic)
        }
      }
    },
    publish(topic, message) {
      for (const callback of [...(topics.get(topic) ?? [])]) callback(message)
    },
  }
}
