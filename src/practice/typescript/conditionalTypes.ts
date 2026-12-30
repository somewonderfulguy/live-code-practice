/**
 * Practise conditional types and `infer` by replacing the `unknown` aliases
 * in this file. Start by removing each member of `T` assignable to `U`.
 * If no members remain, the result is `never`.
 *
 * @example
 * ```ts
 * type Active = MyExclude<'idle' | 'loading' | 'done', 'idle'>
 * // 'loading' | 'done'
 * type Empty = MyExclude<'a' | 'b', string> // never
 * ```
 */
export type MyExclude<T, U> = unknown

/**
 * Keep just the members of `T` assignable to `U`. Preserve their full types,
 * including any fields beyond those required by `U`.
 *
 * @example
 * ```ts
 * type Action = { type: 'create', name: string } | { type: 'delete', id: number }
 * type Removal = MyExtract<Action, { type: 'delete' }>
 * // { type: 'delete', id: number }
 * type Empty = MyExtract<'a' | 'b', number> // never
 * ```
 */
export type MyExtract<T, U> = unknown

/**
 * Remove `null` and `undefined`. Match the built-in `NonNullable` even for
 * `unknown`, which becomes `{}`. That type includes non-nullish primitives.
 *
 * @example
 * ```ts
 * type Name = MyNonNullable<string | null | undefined> // string
 * type Empty = MyNonNullable<null | undefined>         // never
 * type Defined = MyNonNullable<unknown>                // {}
 * ```
 */
export type MyNonNullable<T> = unknown

/**
 * Get the union of all element types of a mutable or readonly array or tuple.
 * Empty tuples and non-array inputs yield `never`.
 *
 * @example
 * ```ts
 * type Item = ArrayItem<readonly ['first', 2]> // 'first' | 2
 * type Name = ArrayItem<string[]>              // string
 * type Empty = ArrayItem<[]>                   // never
 * type Other = ArrayItem<string>               // never
 * ```
 */
export type ArrayItem<T> = unknown

/**
 * Get the first element's type only when one is guaranteed. Support mutable
 * and readonly tuples with a required head, including tuples with rest
 * elements. Ordinary arrays, empty tuples and optional heads yield `never`.
 *
 * @example
 * ```ts
 * type Head = FirstArrayItem<readonly ['first', 2]> // 'first'
 * type Label = FirstArrayItem<[string, ...number[]]> // string
 * type ArrayHead = FirstArrayItem<string[]>          // never
 * type Maybe = FirstArrayItem<[name?: string]>       // never
 * ```
 */
export type FirstArrayItem<T> = unknown

type Callable = (...args: never[]) => unknown

/**
 * Infer the return type of a function. Use the last signature of an
 * overloaded function. Reject non-callable inputs at compile time.
 *
 * @example
 * ```ts
 * type Result = MyReturnType<(id: number) => 'ok'> // 'ok'
 * type Identity = MyReturnType<<T>(value: T) => T> // unknown
 * type Bad = MyReturnType<string>                  // Compile error
 * ```
 */
export type MyReturnType<T extends Callable> = unknown

/**
 * Infer a function's parameter tuple, keeping optional and rest parameters.
 * Follow the same overload and input rules as `MyReturnType`.
 *
 * @example
 * ```ts
 * type Save = (id: number, force?: boolean) => void
 * type Args = FnParams<Save> // [id: number, force?: boolean | undefined]
 * type Names = FnParams<(...names: string[]) => void> // string[]
 * ```
 */
export type FnParams<T extends Callable> = unknown

/**
 * Unwrap one layer of `Promise` for each union member. Keep other types
 * unchanged, including a value typed only as `PromiseLike`.
 *
 * @example
 * ```ts
 * type Once = UnwrapPromise<Promise<Promise<string>>> // Promise<string>
 * type Mixed = UnwrapPromise<number | Promise<string>> // number | string
 * type Other = UnwrapPromise<PromiseLike<42>> // PromiseLike<42>
 * ```
 */
export type UnwrapPromise<T> = unknown

/**
 * Infer the value after awaiting a function call. Recursively unwrap nested
 * promises and promise-like results, preserving synchronous results and
 * processing every member of a union. Require a callable input.
 *
 * @example
 * ```ts
 * type Load = () => Promise<Promise<string>> | undefined
 * type Data = AsyncReturnType<Load>                   // string | undefined
 * type Ready = AsyncReturnType<() => PromiseLike<42>> // 42
 * type Sync = AsyncReturnType<() => 'ok'>             // 'ok'
 * type Bad = AsyncReturnType<Promise<number>>         // Compile error
 * ```
 */
export type AsyncReturnType<T extends Callable> = unknown

// Check your work with `node src/practice/check.mjs practice typescript/conditionalTypes`.
