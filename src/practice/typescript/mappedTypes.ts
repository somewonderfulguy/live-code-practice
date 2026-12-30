/**
 * Use mapped types to make every top-level property optional. Preserve
 * readonly modifiers, nested requirements and tuple positions. Throughout
 * this file, support string, numeric and symbol keys.
 *
 * @example
 * ```ts
 * type Draft = MyPartial<{ readonly id: number, details: { name: string } }>
 * // { readonly id?: number, details?: { name: string } }
 * const empty: Draft = {}               // OK
 * const bad: Draft = { details: {} }   // Compile error because name is missing
 * type Pair = MyPartial<[string, number]> // [string?, number?]
 * ```
 */
export type MyPartial<T> = unknown

/**
 * Require every top-level property. Preserve readonly modifiers and any
 * `undefined` explicitly present in a property's declared type.
 *
 * @example
 * ```ts
 * type Full = MyRequired<{ readonly id?: number, note?: string | undefined }>
 * // { readonly id: number, note: string | undefined }
 * const full: Full = { id: 1, note: undefined } // OK
 * const missing: Full = { id: 1 }              // Compile error
 * ```
 */
export type MyRequired<T> = unknown

/**
 * Make every top-level property readonly. Preserve optionality. Arrays
 * become readonly arrays, and nested objects keep their own modifiers.
 *
 * @example
 * ```ts
 * type Numbers = MyReadonly<number[]> // readonly number[]
 * declare const user: MyReadonly<{ details: { name: string }, email?: string }>
 * user.details.name = 'Lin'         // OK
 * user.details = { name: 'Lin' }    // Compile error
 * ```
 */
export type MyReadonly<T> = unknown

/**
 * Keep just the keys in `K` with their original types, optionality and
 * readonly modifiers. Reject a key missing from `T` at compile time.
 *
 * @example
 * ```ts
 * type User = { readonly id: number, name: string, email?: string }
 * type Contact = MyPick<User, 'id' | 'email'>
 * // { readonly id: number, email?: string }
 * type Empty = MyPick<User, never>   // {}
 * type Bad = MyPick<User, 'phone'>   // Compile error
 * ```
 */
export type MyPick<T, K extends keyof T> = unknown

/**
 * Remove the keys in `K`. Ignore keys missing from `T`. Keep the types and
 * modifiers of all remaining properties.
 *
 * @example
 * ```ts
 * type User = { readonly id: number, name: string, email?: string }
 * type Contact = MyOmit<User, 'name' | 'phone'>
 * // { readonly id: number, email?: string }
 * type Empty = MyOmit<User, keyof User> // {}
 * ```
 */
export type MyOmit<T, K extends PropertyKey> = unknown

/**
 * Collect all property value types into one union. Include `undefined`
 * when reading an optional property. An empty object yields `never`.
 *
 * @example
 * ```ts
 * type Values = ValueOf<{ name: string, age?: number }>
 * // string | number | undefined
 * type Literals = ValueOf<{ first: 'a', second: 2 }> // 'a' | 2
 * type Empty = ValueOf<{}> // never
 * ```
 */
export type ValueOf<T> = unknown

// Check your work with `node src/practice/check.mjs practice typescript/mappedTypes`.
