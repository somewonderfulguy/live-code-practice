# Data Transformation Practice

Turn arrays and plain records into UI-friendly data without mutating the inputs.
Each exercise has a typed `.ts` starter and a matching `.resolved.ts` reference.
Starters throw a TODO error. Implement your own solution before opening the
reference.

## Recommended Order

| Order | Module | Exports | Main idea |
| --- | --- | --- | --- |
| 1 | [mergeUsersWithProfiles.ts](mergeUsersWithProfiles.ts) | `mergeUsersWithProfiles` | Indexed left join |
| 2 | [buildUserPaymentsSummary.ts](buildUserPaymentsSummary.ts) | `buildUserPaymentsSummary` | Group and aggregate |
| 3 | [uniqueByEmail.ts](uniqueByEmail.ts) | `uniqueByEmail`, `uniqueBy` | Normalize keys and retain first records |
| 4 | [findUsersWithoutOrders.ts](findUsersWithoutOrders.ts) | `findUsersWithoutOrders` | Anti-join |
| 5 | [findUsersWithPosts.ts](findUsersWithPosts.ts) | `findUsersWithPosts` | Existence join |
| 6 | [countOrdersByStatus.ts](countOrdersByStatus.ts) | `countOrdersByStatus`, `countBy` | Counting and safe dictionaries |
| 7 | [sortUsers.ts](sortUsers.ts) | `sortUsers`, `sortUsersByDate` | Multiple sort keys |
| 8 | [dedupeBy.ts](dedupeBy.ts) | `dedupeBy` | Generic key selection |
| 9 | [normalize.ts](normalize.ts) | `normalize`, `normalizeTwo` | Entity lookup plus display order |
| 10 | [buildUserDetails.ts](buildUserDetails.ts) | `buildUserDetails` | One-to-many join and totals |
| 11 | [filterProducts.ts](filterProducts.ts) | `filterProducts` | Combined filtering and sorting |
| 12 | [paginate.ts](paginate.ts) | `paginate` | Pagination and argument validation |
| 13 | [collectIds.ts](collectIds.ts) | `collectIdsDFS`, `collectIdsBFS` | Forest traversal |

## Practice Loop and Commands

Run commands from the repository root after installing its declared dependencies.

```bash
# Type-check and test your implementation of one exercise.
node src/practice/check.mjs practice data-transformations/mergeUsersWithProfiles

# Check one reference, or every reference in this group.
node src/practice/check.mjs reference data-transformations/mergeUsersWithProfiles
node src/practice/check.mjs reference data-transformations
```

Read the contract, implement the starter, run its practice check, and explain the
ordering, edge cases and complexity aloud. A passing reference check validates
the answer key; it does not record your practice progress. Both variants in a
module belong to that module's check.

## Shared Input and Mutation Rules

Inputs are dense readonly arrays of the exported record types. Numeric IDs and
amounts are finite numbers, names and other fields have the declared types, and
records are plain data. Runtime validation of arbitrary JSON is outside these
tasks. Specific validation rules for dates, pagination and filter arguments
appear below.

Do not mutate arrays or records. Returning an original record by reference is
allowed unless a task explicitly requires a copy. New arrays are always
independent; they are shallow rather than deep clones. Map/Set targets below
assume average constant-time lookup. Include output size in your explanation.

## 1. Merge Users with Profiles

Implement `mergeUsersWithProfiles(users, profiles)`. Each output row has the user
fields and a `profile` object or `null`.

```ts
mergeUsersWithProfiles(
  [{ id: 1, name: 'Ada', email: 'a@example.com' }, { id: 2, name: 'Lin', email: 'l@example.com' }],
  [{ userId: 1, city: 'Kyiv', isActive: true }],
)
// [
//   { id: 1, name: 'Ada', email: 'a@example.com', profile: { userId: 1, city: 'Kyiv', isActive: true } },
//   { id: 2, name: 'Lin', email: 'l@example.com', profile: null },
// ]
```

- Preserve every user row in input order, including repeated user IDs.
- Match `profile.userId === user.id`. For duplicate profiles, the last profile
  wins. Profiles without a matching user do not create rows.
- Return new user rows and new profile objects. Empty users produce `[]`;
  empty profiles give `null` on every user.

Target: `O(u + p)` time, `O(p)` lookup space plus `O(u)` output.

## 2. Summarize User Payments

Implement `buildUserPaymentsSummary(payments)`. Return a plain object keyed by
`userId` with `{ paymentsCount, totalPaid }`.

```ts
buildUserPaymentsSummary([
  { id: 1, userId: 7, amount: 100, status: 'paid' },
  { id: 2, userId: 7, amount: 50, status: 'failed' },
  { id: 3, userId: 8, amount: 20, status: 'failed' },
])
// { 7: { paymentsCount: 2, totalPaid: 100 }, 8: { paymentsCount: 1, totalPaid: 0 } }
```

Count every payment row, even repeated payment IDs. Sum only paid rows; zero and
negative amounts are valid and contribute normally. Include users with failed
payments only, with a zero total. Empty input returns `{}`. Object keys are
strings at runtime; object enumeration order is not a display-order contract.

Target: `O(n)` time and `O(k)` result space for `k` distinct users.

## 3. Remove Duplicate Emails

Implement `uniqueByEmail(users)`. Compare emails after `trim().toLowerCase()`.
Keep the first original user object for each normalized email and retain the
order of those first appearances. Do not rewrite its email or other fields.

```ts
uniqueByEmail([
  { id: 1, name: 'Ada', email: ' ADA@example.com ' },
  { id: 2, name: 'Ada again', email: 'ada@example.com' },
  { id: 3, name: 'Lin', email: 'lin@example.com' },
]).map(user => user.id) // [1, 3]
```

Empty input returns `[]`. Blank emails normalize to the same empty key, so only
the first survives. This is a specified matching rule, not general email
validation or a claim about all mail providers.

The original generic follow-up is `uniqueBy(items, key)`. Retain first records
by the exact selected property value, using Map/Set equality, without email
normalization. Preserve generic record fields and retained object identities.
For example, `uniqueBy([{ id: 1, group: 'a' }, { id: 2, group: 'a' }], 'group')`
keeps the first row. Missing optional properties share the `undefined` key.

Target: `O(n + c)` time for `c` total email characters and `O(k)` retained keys
plus output.

## 4. Find Users Without Orders

Implement `findUsersWithoutOrders(users, orders)`. Match `order.userId` to
`user.id` and return only user rows with no matching order.

For users with IDs `[1, 2, 3, 4]` and orders belonging to `[1, 1, 3]`, return
users `[2, 4]` in that order. Empty orders retain all users. Duplicate orders
only affect whether a user has a match; orphan orders are ignored. Repeated user
rows are retained or removed individually under the same matching rule.
Retained records keep their identities.

Target: `O(u + o)` time, `O(o)` lookup space plus output.

## 5. Find Users with Posts

Implement `findUsersWithPosts(users, posts)` with explicit inputs rather than
the old worksheet's global fixtures. The post foreign key is `user_id`.

For users `[1, 2, 3]` and post authors `[2, 2, 1]`, return users `[1, 2]`.
Preserve user order and retained record identities. Multiple posts do not
multiply users. Unknown authors create no rows. Empty posts return `[]`;
duplicate user rows with a match remain duplicate rows.

Target: `O(u + p)` time, `O(p)` lookup space plus output.

## 6. Count Orders by Status

Implement `countOrdersByStatus(orders)`. Always return all three status keys,
including zero counts.

```ts
countOrdersByStatus([{ id: 1, status: 'paid' }, { id: 2, status: 'paid' }])
// { paid: 2, pending: 0, failed: 0 }
countOrdersByStatus([]) // { paid: 0, pending: 0, failed: 0 }
```

Repeated IDs count as separate rows. The optional original follow-up is
`countBy(items, key)`: count a selected string-valued property on generic records.
It returns only encountered values, so `countBy([], 'status')` returns `{}`.
Keys such as `'__proto__'` and `'constructor'` must be ordinary own dictionary
entries, not interact with the object's prototype.

Target: `O(n)` time. Fixed status counts use `O(1)` result space; generic
`countBy` uses `O(k)` for distinct values.

## 7. Sort Users by Score or Date

Implement both exports:

- `sortUsers(users)`: descending score, then ascending name using ordinal
  JavaScript string comparison (`<`/`>`). Case matters; no locale-dependent
  collation. Equal score and name retain input order.
- `sortUsersByDate(users)`: newest `createdAt` first, with equal timestamps
  retaining input order. Accept valid ISO date-time strings with an explicit
  timezone. Reject an unparseable date with `RangeError`.

For scores/names `[(90, 'Charlie'), (100, 'Alice'), (100, 'Bob')]`, the first
function returns Alice, Bob, Charlie. For dates January 10, 12 and 11, the
second returns January 12, 11, 10. Empty inputs return new empty arrays.
Return a new array and retain the original user objects.

Target: `O(n log n)` comparisons and `O(n)` copied/decorated storage. String
comparison also depends on the characters inspected; sort implementations may
use their own working storage.

## 8. Generic Deduplication

Implement `dedupeBy(items, getKey)`. Retain the first item for each key and its
original position. The selector returns a string, number or symbol; call it
once for every item in input order.

```ts
dedupeBy([{ id: 1, group: 'a' }, { id: 2, group: 'a' }, { id: 3, group: 'b' }], item => item.group)
// [{ id: 1, group: 'a' }, { id: 3, group: 'b' }]
dedupeBy([0, 0, 1], value => value) // [0, 1]
```

Use Map/Set equality: `NaN` matches `NaN` and `0` matches `-0`. Distinct symbols
remain distinct. Empty input returns `[]`. Selector errors propagate.

Target: `O(n)` plus selector cost; `O(k)` keys plus result.

## 9. Normalize Entity Records

Implement `normalize(items)` and `normalizeTwo(items)` with identical behavior.
Use two approaches, such as a loop and a reducer.

```ts
normalize([{ id: 7, name: 'Old' }, { id: 2, name: 'Lin' }, { id: 7, name: 'New' }])
// {
//   entities: { 2: { id: 2, name: 'Lin' }, 7: { id: 7, name: 'New' } },
//   byId: [7, 2],
// }
```

`entities` stores the last original object for an ID. `byId` lists distinct IDs
in first-appearance order, regardless of numeric object-key enumeration. Empty
input returns `{ entities: {}, byId: [] }`. Preserve generic entity fields and
record identities; do not clone or mutate them.

Target: `O(n)` time and `O(k)` space. Avoid repeatedly spreading the growing
accumulator, which can turn the task quadratic.

## 10. Build User Details

Implement `buildUserDetails(users, profiles, orders)`. Return one new row per
user, in user order, with `profile: Profile | null`, `orders: Order[]` and
`totalPaid: number`. Match both foreign keys on `userId`.

For users `[1, 2, 3]`, profiles for `[1, 3]` and orders
`[{ userId: 1, total: 100, status: 'paid' }, { userId: 1, total: 50, status: 'failed' }]`,
user 1 has both orders and `totalPaid: 100`; user 2 has `profile: null` and no
orders; user 3 has its profile, no orders and a zero total.

- Last duplicate profile wins; orphan profiles/orders are ignored.
- Keep all matching order rows, including duplicate IDs, in original order.
- Sum only paid order totals. Zero and negative totals are valid.
- Repeated user IDs produce repeated output rows.
- Copy result rows, profiles, order arrays and order objects. Missing orders
  produce an independent empty array on each row.

Target: `O(u + p + o + r)` time and storage including output, where `r` is the
number of output order rows. With unique user IDs, `r <= o` and this is linear
in the three input sizes. Repeating users can repeat their orders in the output.

## 11. Filter and Sort Products

Implement `filterProducts(products, filters)`. Combine all supplied filters with
AND. Search the title by a trimmed, case-insensitive substring. An empty query
imposes no restriction. Category is exact; minimum/maximum prices are inclusive;
`inStockOnly: true` requires stock, while false or absent imposes no restriction.

```ts
filterProducts(products, {
  query: ' guide ', category: 'books', maxPrice: 40,
  inStockOnly: true, sortBy: 'rating', sortDirection: 'desc',
})
// Matching in-stock books with "guide" in the title, costing <= 40,
// sorted by descending rating.
```

- Without `sortBy`, preserve input order. A direction alone is ignored.
- Sort by price/rating numerically or lowercased title with ordinal comparison.
  Direction defaults to ascending. Equal keys retain input order.
- Non-finite price bounds throw `RangeError`, even for empty input. Reversed
  bounds produce `[]`. Valid product records have finite price/rating values.
- Return a new array containing the original product objects.

Target: `O(n + m log m)` comparisons for `m` matches, plus title-character
processing, and `O(n + m)` storage in a straightforward implementation.

## 12. Paginate an Array

Implement `paginate(items, page, pageSize)` using one-based pages.

```ts
paginate([1, 2, 3, 4, 5], 2, 2)
// { items: [3, 4], page: 2, pageSize: 2, totalItems: 5,
//   totalPages: 3, hasNextPage: true, hasPrevPage: true }
```

Both arguments must be safe integers. `pageSize < 1` throws `RangeError`.
Clamp any integer `page < 1` to 1. Reject fractions, `NaN` and infinities.

Retain a requested page beyond the last page rather than clamping it: its items
are empty, `hasNextPage` is false and `hasPrevPage` is true if any earlier
populated page exists. Empty input has `totalPages: 0` and both flags false,
including for a requested page beyond 1. Copy the selected items into a new
array and preserve element identities.

Target: `O(k)` time and result space for `k` returned items; array length and
metadata calculations are constant time.

## 13. Collect IDs with DFS and BFS

Implement recursive `collectIdsDFS(forest)` and iterative `collectIdsBFS(forest)`.
The input is a finite acyclic forest. Roots and each children array have a
defined left-to-right order. Do not deduplicate IDs.

```ts
const forest = [
  { id: 'a', children: [{ id: 'a1' }, { id: 'a2', children: [{ id: 'a2-1' }] }] },
  { id: 'b', children: [{ id: 'b1' }] },
]
collectIdsDFS(forest) // ['a', 'a1', 'a2', 'a2-1', 'b', 'b1']
collectIdsBFS(forest) // ['a', 'b', 'a1', 'a2', 'b1', 'a2-1']
```

DFS is preorder; BFS visits an entire level before the next one. Missing or
empty children both represent leaves; an empty forest returns `[]`. Repeated
IDs remain repeated. Shared subtrees, if present, are visited for every
occurrence. Cycles are outside this contract.

Target: `O(n)` visits and `O(n)` result space. Recursive DFS adds `O(h)` stack
space and is limited by the JavaScript call stack. A BFS queue using an array
plus a head index uses `O(n)` storage and avoids repeated `shift()` calls.

## Earlier Work

All 26 previous files are preserved byte-for-byte in
[attempts/legacy](attempts/legacy). The [archive map](attempts/README.md) connects
the old worksheets, attempts and references to these modules. The archive
manifest records each original size and SHA-256 hash. Existing attempts are
historical work, not passing solutions.
