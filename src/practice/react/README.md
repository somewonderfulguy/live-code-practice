# React Practice

Practise hooks, async interfaces, forms, list updates and component composition
with explicit contracts and runnable checks. Implement the starter before
reading its `.resolved` neighbor. Reference components compose reference
helpers; your components can compose your completed practice hooks.

| Order | Starter | Reference | Focus |
| --- | --- | --- | --- |
| 1 | [useDebounce.ts](useDebounce.ts) | [useDebounce.resolved.ts](useDebounce.resolved.ts) | Value debouncing, generic values and cleanup |
| 2 | [debounce.tsx](debounce.tsx) | [debounce.resolved.tsx](debounce.resolved.tsx) | Controlled inputs: callback versus value debouncing |
| 3 | [useQuery.ts](useQuery.ts) | [useQuery.resolved.ts](useQuery.resolved.ts) | Request states, retry, cancellation and stale results |
| 4 | [controlledForm.tsx](controlledForm.tsx) | [controlledForm.resolved.tsx](controlledForm.resolved.tsx) | Form state, validation, conditional fields and reset |
| 5 | [taskList.tsx](taskList.tsx) | [taskList.resolved.tsx](taskList.resolved.tsx) | Immutable updates, stable keys, inline editing and derived state |
| 6 | [accordion.tsx](accordion.tsx) | [accordion.resolved.tsx](accordion.resolved.tsx) | Composition, state ownership and accessible markup |
| 7 | [searchablePosts.tsx](searchablePosts.tsx) | [searchablePosts.resolved.tsx](searchablePosts.resolved.tsx) | Assemble the hooks into a complete search interface |

## Practice in stages

Prioritize debounce and useQuery because both have appeared in your interviews.
Then cover the form and task list; add the accordion for composition and state
ownership. Use searchable posts as the final async assembly exercise.

| Exercise | Core pass | Follow-up pass |
| --- | --- | --- |
| useDebounce | Initial value, trailing updates, timer reset and cleanup | Changing delays, zero delay, function values and invalid delays |
| Debounced inputs | Responsive controlled input and one trailing publication | Compare callback/value semantics and changing callback dependencies |
| useQuery | Loading/success/error and manual refetch | Cancellation, stale responses, disabled state, callback identity and StrictMode |
| Profile form | Controlled fields, validation and valid submission | Conditional company field, payload normalization and reset |
| Task list | Add, toggle, delete and filter | Inline edit/save/cancel, stable identity and derived counts |
| Accordion | Open/close one panel and render React content | Controlled/uncontrolled variants, reordered items and linked ARIA attributes |
| Searchable posts | Compose the hooks and render request states | Retry, rapid query changes and cleanup during a request |

The checks validate the complete contract below, including follow-ups; they are
not separate difficulty modes. During a first attempt, verify the core in the
preview, then finish the follow-ups before expecting the focused check to pass.
Explain your state choices, effect dependencies and cleanup aloud.

## Commands

From the repository root, after `pnpm install`:

```bash
node src/practice/check.mjs practice react/useDebounce
node src/practice/check.mjs reference react/useDebounce
node src/practice/check.mjs practice react/controlledForm
node src/practice/check.mjs practice react/taskList
node src/practice/check.mjs practice react/accordion
node src/practice/check.mjs reference react
pnpm dev
```

The app starts with a practice map. Its **Show solved React preview** button
opens the reference examples; it does not execute your starter files. To preview
your implementation, change the corresponding imports in `preview.tsx` from
`.resolved.js` to `.js` after implementing the required modules. TypeScript
resolves those `.js` specifiers to the local `.ts` or `.tsx` source.

The checks use React DOM and jsdom, controlled timers and deferred promises.
They check effects, rerenders, cleanup, stale requests, form payloads, list
updates and accordion state without network access or arbitrary sleeps.
jsdom does not validate actual layout,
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

## 2. Debounce an input in two ways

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

## 3. Model a request lifecycle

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

## 4. Build a controlled profile form

Implement `ProfileForm({ onSubmit })` using the exported `ProfileValues` type.
The callback receives `{ name, email, role, company, wantsUpdates }`.

- Render fields labeled **Full name**, **Email**, **Role** and **Receive updates**.
  Role is a select with `developer` and `lead` values. Updates is a checkbox.
  Start with empty strings, the developer role and an unchecked checkbox.
- Show a **Company** field only for the lead role.
- Submit with **Save profile**. Validate on submission: a nonblank trimmed name,
  an email matching `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, and a nonblank trimmed company
  for a lead. This is deliberately bounded email validation for the exercise.
- Show field-specific errors. Associate them through `aria-describedby` and mark
  invalid fields with `aria-invalid`. Disable browser validation with
  `noValidate` so the exercise's validation handles submission consistently.
- Invalid submissions must not call `onSubmit`. Valid ones pass trimmed strings,
  the selected role and the checkbox boolean. A developer payload always has
  `company: ''`, including after switching from lead.
- **Reset** restores all initial defaults and clears validation errors without
  submitting. Submission itself does not reset the form.

Use controlled inputs and native form semantics. Keep this exercise synchronous;
the async exercises already cover request handling. Rendering and validation are
constant work for this fixed set of fields.

## 5. Manage an editable task list

Implement `TaskList({ initialTasks = [] })`. A task is
`{ id: string, title: string, completed: boolean }`. Seed local state from
`initialTasks` on mount only; do not mutate the supplied array or its objects.
Initial task ids are unique.

- Add through a form with a **New task** input and **Add task** button. Trim the
  title, ignore blank submissions, then clear the input after a successful add.
  Added tasks start incomplete and receive unique stable ids, including after
  deletion and when initial tasks are present.
- Render a list labeled **Tasks**. Each row has a **Complete <title>** checkbox,
  **Edit <title>** button and **Delete <title>** button.
- Edit one task at a time through an **Edit task** input, **Save edit** and
  **Cancel edit** buttons. Save a trimmed nonblank title. A blank save leaves
  the task unchanged and keeps editing open; cancel discards the draft.
  Starting another edit discards the previous unsaved draft.
- A **Show tasks** select has `all`, `active` and `completed` values, displayed
  as **All**, **Active** and **Completed**. An empty filtered view displays
  **No tasks found.** with `role="status"`.
- Render an output labeled **Task summary**, for example `1 of 3 completed`.
  Counts describe all tasks, regardless of the filter. Derive counts and the
  visible list during render rather than maintaining duplicate state.
- Use immutable updates and stable task ids for React keys and operations.
  Deleting an edited task also closes its editor.

Rendering, filtering and ordinary list updates are O(n), with O(n) task storage.
As an optional second implementation, move the update logic into `useReducer`;
the same behavior checks should still pass.

## 6. Build a reusable accordion

Implement `Accordion({ items, activeId, defaultActiveId, onActiveChange })`.
Items are `{ id: string, title: string, content: ReactNode }` with unique stable
ids. Accept React content so callers can compose paragraphs, lists or components.

- Show each title in a native button inside an `h3`. At most one panel is open;
  clicking an open title closes it, and another title switches the open panel.
- In uncontrolled mode (`activeId === undefined`), start closed unless
  `defaultActiveId` selects an item. It seeds initial state only.
- In controlled mode, `activeId` determines the visible panel. `null` closes
  all panels. A click requests the next id or null through `onActiveChange`;
  the parent must update the prop to change the display. A controlled accordion
  without the callback remains controlled.
- In either mode, call the optional callback only for a user toggle, never just
  because props changed. An id absent from `items` displays all panels closed.
  Reordering items preserves identity by id.
- Each button has `aria-expanded` and `aria-controls` pointing to its panel.
  Each panel has `role="region"` and `aria-labelledby` pointing to its button.
  Keep collapsed panels hidden. DOM ids must be unique across multiple accordion
  instances; item ids alone are not enough.
- Keep the native button's keyboard behavior. Custom arrow-key navigation and
  focus traps are outside this exercise.

Rendering is O(n). The uncontrolled component stores one active id; it does not
need effects to mirror props into state.

## 7. Search posts with complete states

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

## Short debugging follow-ups

Use temporary changes in your own attempts; keep the answer keys intact.

- Give task rows index keys, edit one, then delete or filter a preceding row.
  Explain the identity problem even if a fully controlled editor masks it.
- Introduce a stale state read in an update handler. Show how a functional
  update handles consecutive changes based on the previous state.
- Store the filtered list or completed count separately and reproduce it going
  out of sync. Replace duplicate state with a derived value.
- Make an effect depend on a fresh inline function and diagnose repeated
  requests. Explain which values actually identify the request.
- Reset a controlled accordion's parent state and explain why the child should
  follow its props without an extra synchronization effect.

## Earlier work

All five original React files, including the empty useQuery worksheets and
App_v1, are preserved byte-for-byte under [attempts/legacy](attempts/legacy).
The original utility hook is preserved in
[utilities/attempts/legacy/useDebounce.ts](../utilities/attempts/legacy/useDebounce.ts).
Existing repeat sessions remain in [the shared attempts folder](../attempts/README.md).

## References

- [React useEffect and cleanup](https://react.dev/reference/react/useEffect)
- [React state structure, sharing and reducers](https://react.dev/learn/managing-state)
- [WAI-ARIA accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)
- [React act for component checks](https://react.dev/reference/react/act)
- [MDN AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
