/**
 * Key remapping practice. Read the README first; keep the reference closed for
 * your first attempt. Replace `unknown` with a mapped type using an `as` clause.
 */

/**
 * Turn each string key into get + Capitalize<Key>, with a zero-argument getter
 * returning that property's type. Skip numeric/symbol keys and preserve the
 * original optional/readonly modifiers. This type creates no runtime functions.
 */
export type Getters<T> = unknown

/**
 * Rename each string key to on + Capitalize<Key> + Changed. Each handler
 * takes the new value of that property and returns void. For example,
 * age: number becomes onAgeChanged: (value: number) => void.
 * Follow the same key and modifier rules as Getters.
 */
export type ChangeHandlers<T> = unknown
