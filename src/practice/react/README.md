# React Practice

Practise the same hooks and search interface as the original worksheets, with
explicit contracts and runnable checks. Implement the starter before reading
its `.resolved` neighbor. Reference components compose reference helpers; your
components can compose your completed practice hooks.

| Order | Starter | Reference | Focus |
| --- | --- | --- | --- |
| 1 | [useDebounce.ts](useDebounce.ts) | [useDebounce.resolved.ts](useDebounce.resolved.ts) | Value debouncing, generic values and cleanup |
| 2 | [useQuery.ts](useQuery.ts) | [useQuery.resolved.ts](useQuery.resolved.ts) | Request states, retry, cancellation and stale results |
| 3 | [debounce.tsx](debounce.tsx) | [debounce.resolved.tsx](debounce.resolved.tsx) | Controlled inputs: callback versus value debouncing |
| 4 | [searchablePosts.tsx](searchablePosts.tsx) | [searchablePosts.resolved.tsx](searchablePosts.resolved.tsx) | Complete the old App_v1 search flow |

## Commands

From the repository root, after `pnpm install`:

```bash
node src/practice/check.mjs practice react/useDebounce
node src/practice/check.mjs reference react/useDebounce
node src/practice/check.mjs reference react
pnpm dev
```

The app starts with a practice map. Its **Show solved React preview** button
opens the reference examples; it does not execute your starter files. To preview
your implementation, change the corresponding imports in `preview.tsx` from
`.resolved.js` to `.js` after implementing the required modules. TypeScript
resolves those `.js` specifiers to the local `.ts` or `.tsx` source.

The checks use React DOM and jsdom, controlled timers and deferred promises.
They check effects, rerenders, cleanup, stale requests and UI states without
network access or arbitrary sleeps. jsdom does not validate actual layout,
browser performance or screen-reader behavior; review the running UI too.

## 1. Debounce a value

Implement `useDebounce<T>(value, delayMs = 300): T`.

- Return the initial value immediately.
- Publish a changed value only after that value has stayed unchanged for the
  full delay. Cancel the previous timer when value or delay changes.
- Clear the pending timer on unmount. A zero delay still publishes on a timer.
- Accept function values without invoking them as React state initializers or
  updater functions. Object values follow reference identity, not deep equality.
- Reject negative, infinite or NaN delays with `RangeError`.

The hook keeps one value and one timer: constant additional state. Discuss the
trade-off between debouncing the value and debouncing an imperative callback.

## 2. Model a request lifecycle

Implement `useQuery<T>({ queryKey, queryFn, enabled = true })`. The public types
are in the starter. `queryKey` is a string identifying the current request;
`queryFn(signal)` supplies a promise. Return status, data, error and refetch.

| Situation | Expected state |
| --- | --- |
| Enabled mount, key change or refetch | `loading`, undefined data, null error |
| Successful current request, including falsy data | `success`, returned data, null error |
| Failed current request | `error`, undefined data, an Error object |
| Disabled | `idle`, undefined data, null error; no request |

Abort the previous controller on cleanup, key changes or unmount. Also ignore
results from superseded requests even if the supplied function ignores its
AbortSignal. Convert synchronous throws and non-Error rejections into the error
state. A stable `refetch()` retries the current key; it makes no request while
disabled. Initial enabled state is loading.

A newly allocated callback alone must not refetch indefinitely. Keep the latest
callback available, and use key/enabled/refetch as the request triggers. If
inputs change the data identity, include them in the key. This is a deliberately
small exercise: no shared cache, automatic retries, deduplication, pagination or
TanStack Query/RTK Query compatibility is required. React StrictMode's extra
development setup/cleanup cycle must remain safe.

## 3. Debounce an input in two ways

Implement both `ComponentDebounce` and `ComponentUseDebounce` with `DebounceProps`.

- Render an input with a visible **Search** label. Keep its controlled value
  responsive immediately while the user types.
- Render an output labeled **Published query** with the initial value, then the
  last published value. Publish only the most recent input after `delayMs`.
- Call `onSearch` once for the published change, not for initial mount.
- Clear pending work on unmount. The callback variant can cancel pending work
  if its callback/delay changes; the value variant follows the hook's timer.
- Use a debounced callback for `ComponentDebounce` and the value hook for
  `ComponentUseDebounce`. Compare their cleanup and dependency behavior.

The standalone callback contract is in [utilities](../utilities/README.md).

## 4. Search posts with complete states

Implement `SearchablePosts({ searchPosts, delayMs = 250 })`. The injected function
takes the query and AbortSignal and returns readonly posts with id/title/body.

- Render a controlled input with a visible **Search posts** label.
- Request the empty query on mount. Debounce subsequent input changes.
- Show **Loading posts…** with `role="status"` while the current request runs.
- Show a list containing each title and body on success, or **No posts found.**
  with `role="status"` for an empty result.
- Show the error message with `role="alert"` and a **Retry** button on failure.
  Retry the same committed query; remove the old error after a successful retry.
- Abort and ignore stale requests. Release timers and requests on unmount.

The input updates before the debounce commits a new query, so the previous
result can remain visible during that short waiting period. Once a new request
starts, show its loading state. A slower superseded response must never replace
the current result.

Render work and list output are O(n) in returned posts. The demo in
[preview.tsx](preview.tsx) uses a local cancellable data source; type `error` to
exercise the failure state. It performs no real backend requests.

## Earlier work

All five original React files, including the empty useQuery worksheets and
App_v1, are preserved byte-for-byte under [attempts/legacy](attempts/legacy).
The original utility hook is preserved in
[utilities/attempts/legacy/useDebounce.ts](../utilities/attempts/legacy/useDebounce.ts).
Existing repeat sessions remain in [the shared attempts folder](../attempts/README.md).

## References

- [React useEffect and cleanup](https://react.dev/reference/react/useEffect)
- [React act for component checks](https://react.dev/reference/react/act)
- [MDN AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
