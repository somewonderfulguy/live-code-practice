# Practice Map

Choose one task, read its folder's contract, implement the starter, run the
practice check, then compare the reference. Explain your decisions and repeat
the exercise in a later session to check recall.

| Track | What to practise | Start here |
| --- | --- | --- |
| TypeScript | Generics, narrowing, utility/mapped types, inference | [TypeScript](typescript/README.md) |
| Data transformations | Joins, grouping, sorting, deduplication, pagination | [Data transformations](data-transformations/README.md) |
| Algorithms | Arrays, strings, hashing, searching, sorting, recursion, trees and graphs | [Algorithms](algorithms/README.md) |
| Async | Promise utilities, timeouts, retries, concurrency | [Async](async/README.md) |
| Patterns | Observer, memoization, undo/redo, throttle, thirteen collection drills | [Patterns](patterns/README.md) |
| Utilities | Debounce, clone and equality with bounded contracts | [Utilities](utilities/README.md) |
| React | Hooks, requests, forms, editable lists, composition and search | [React](react/README.md) |
| Data structures | Queue, linked lists, LRU/TTL caches and a min-heap | [Data structures](data-structures/README.md) |
| Big O | Complexity analysis with a separate answer key | [Complexity drills](big-o/README.md) |
| Earlier attempts | Learning passes and repeat sessions | [Historical map](attempts/README.md) |
| Course material | Shared exercises used by a curriculum | [Courses](courses/README.md) |

## Suggested first pass

1. Use TypeScript exercises for a short refresh as needed.
2. Start everyday coding with mergeUsersWithProfiles, countOrdersByStatus and
   uniqueByEmail; cover empty input, missing data, duplicates and ordering.
3. Add array/string practice and explain its complexity.
4. Alternate async and pattern tasks with the React hooks, form, list and
   component exercises.
5. Continue searching, sorting, trees and data structures according to gaps
   revealed by practice.

This is a practice order, not a completion record. A stored attempt or resolved
file does not establish independent mastery.

## Focused commands

Run from the repository root:

```bash
node src/practice/check.mjs --help
node src/practice/check.mjs practice data-transformations/mergeUsersWithProfiles
node src/practice/check.mjs reference data-transformations/mergeUsersWithProfiles
node src/practice/check.mjs reference algorithms
node src/practice/check.mjs reference
```

The active implementation is `taskName.ts`; the answer key is
`taskName.resolved.ts`. React components use `.tsx`. Exact names are listed
by `--help`. Each README specifies inputs, outputs, examples, edge cases,
constraints and the intended time/space reasoning.

## Earlier versions

Reorganized folders preserve originals in `attempts/legacy` with hash manifests.
The shared `attempts/` tree is retained for repeat-pass history. Historical code
may be incomplete or incorrect and is outside focused checks. The original
TypeScript archive and current TypeScript exercises are unchanged.
