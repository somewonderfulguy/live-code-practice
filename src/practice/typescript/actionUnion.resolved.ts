type Prettify<T> = { [K in keyof T]: T[K] } & {}

export type Actions = {
  login: { username: string; password: string }
  logout: { reason: string }
  update: { id: string; data: unknown }
}

// For each key, use that same key to look up the matching payload.
export type TaggedByKey = {
  [K in keyof Actions]: Prettify<{ type: K } & Actions[K]>
}

export type Action = TaggedByKey[keyof TaggedByKey]
