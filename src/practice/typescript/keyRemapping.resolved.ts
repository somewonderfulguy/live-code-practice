/**
 * Reference: remap object keys while retaining their corresponding value types.
 * These types describe getters and change handlers.
 */

export type Getters<T> = {
  // Intersecting with string drops numeric/symbol keys before capitalization.
  // Mapping over keyof T keeps each property's optional/readonly modifiers.
  [Key in keyof T as `get${Capitalize<string & Key>}`]: () => T[Key]
}

export type ChangeHandlers<T> = {
  [Key in keyof T as `on${Capitalize<string & Key>}Changed`]: (value: T[Key]) => void
}
