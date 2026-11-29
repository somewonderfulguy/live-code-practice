type Prettify<T> = unknown

/** Derive the type of a single dispatch argument from this map of payloads. */
export type Actions = {
  login: { username: string; password: string }
  logout: { reason: string }
  update: { id: string; data: unknown }
}

// TODO: Keep each key and add it to its payload as a literal 'type' field.
// For example, TaggedByKey['logout'] should have type: 'logout' and reason: string.
export type TaggedByKey = unknown

// TODO: Derive a union of the values in TaggedByKey. Adding a key to Actions
// should automatically give dispatch another valid argument.
export type Action = unknown
