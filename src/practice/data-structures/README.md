# Data Structures Practice

Implement small generic structures from explicit contracts. Each starter exports
the intended API and throws TODO errors until implemented. Compare its
self-contained .resolved.ts reference after an independent attempt.

| Order | Topic | Exercise | Main idea |
| --- | --- | --- | --- |
| 1 | [Linked lists](linked-list/README.md) | singlyLinkedList | Head/tail, node links and index boundaries |
| 2 | [Linked lists](linked-list/README.md) | doublyLinkedList | Previous links and symmetric removal |
| 3 | [Queue](queue/README.md) | queue | FIFO with constant-time end operations |
| 4 | [Caches](cache/README.md) | lruCache | Recency, Map insertion order and eviction |
| 5 | [Caches](cache/README.md) | ttlCache | Expiration boundaries and lazy cleanup |
| 6 | [Heap](heap/README.md) | minHeap | Binary-heap invariant and priority-queue operations |

## Interview Priority

Keep following the course order. For interview practice, queue behavior and the
LRU cache remain useful core exercises; the [min-heap](heap/README.md) is a
**P2 / Medium** follow-up after the core algorithm patterns. Its small numeric
API focuses on sift-up/sift-down rather than a general-purpose queue library.

Native Map/Set are already used throughout joins, counting and lookup tasks.
Stack operations are exercised in
[valid parentheses](../algorithms/strings/README.md#valid-parentheses).
Use those tasks to explain the choice of a structure alongside implementing
the structures here. The [algorithm additions](../algorithms/README.md#interview-additions-and-priorities)
cover complement lookup, canonical keys, efficient sorting and graph search.

## Commands

From the repository root:

    node src/practice/check.mjs practice data-structures/queue/queue
    node src/practice/check.mjs reference data-structures/queue/queue
    node src/practice/check.mjs practice data-structures/heap/minHeap
    node src/practice/check.mjs reference data-structures

The focused runner strictly type-checks the selected module and tests meaningful
behavior. A fresh starter is expected to fail. Passing reference checks validates
the answer key, not personal progress. Explain invariants and complexity aloud,
then reimplement later to check recall.

Existing Vitest suites stay at their original paths and remain skipped by
default. Enable the chosen suite when ready; do not interpret skipped tests as
passing implementations. The global runner needs no changes to those tests.

## Earlier Work

All 15 original files are preserved byte-for-byte under
[attempts/legacy](attempts/legacy), including READMEs, tests, empty starters,
cache attempts and earlier references. Each original relative path maps to the
same path under attempts/legacy; [manifest.json](attempts/legacy/manifest.json)
records original byte counts and SHA-256 hashes. Cache .attempt.ts files now
live in that archive instead of alongside the new starter.

This pass makes optional links compatible with strict exact-optional-property
checking. It also documents noninteger indices, cache expiration boundaries,
undefined values and invalid constructor arguments.
