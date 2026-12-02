# Algorithms Practice

Build an implementation from a precise contract, explain its invariant and
complexity, and check its behavior before reading the answer. Every task has a
typed .ts starter and a matching self-contained .resolved.ts reference. Starter
bodies deliberately throw TODO errors. Bonus APIs listed in each topic are part
of that file's check.

## Recommended Order

| Order | Topic | Exercise order |
| --- | --- | --- |
| 1 | [Arrays](arrays/README.md) | runningTotals, removeDuplicatesFromSortedArray, mergeSortedArrays, maxSubarraySumOfSizeK, mergeIntervals, twoSum |
| 2 | [Strings](strings/README.md) | isPalindrome, validParentheses, longestSubstringWithoutRepeatingChars, groupAnagrams |
| 3 | [Searching](searching/README.md) | linearSearch, binarySearch, twoCrystalBalls |
| 4 | [Sorting](sorting/README.md) | bubbleSort, mergeSort |
| 5 | [Recursion](recursion/README.md) | factorial, fibonacci |
| 6 | [Trees](trees/README.md) | findNodeById, flattenCategories, buildCommentTree |
| 7 | [Graphs](graphs/README.md) | shortestPathBFS |

This is an order for these existing tasks, not a prerequisite to every frontend
exercise. Move between algorithms and practical UI/data tasks.

## Interview Additions and Priorities

These tasks fill gaps in the current course work. P1 means cover early in an
interview pass; P2 means a follow-up after the core patterns. Sizes describe
relative implementation effort, not a deadline.

| Priority | Size | Task | What it adds |
| --- | --- | --- | --- |
| P1 | Small | [Two Sum](arrays/twoSum.ts) | Complement lookup, duplicate values and original indices |
| P1 | Small | [Group anagrams](strings/groupAnagrams.ts) | Build a canonical key from character counts, then group |
| P1 | Medium | [Merge sort](sorting/mergeSort.ts) | Stable O(n log n) sorting and divide-and-conquer |
| P1 | Medium | [BFS shortest path](graphs/shortestPathBFS.ts) | Graph cycles, visited vertices and path reconstruction |
| P2 | Medium | [Min-heap](../data-structures/heap/README.md) | Priority-queue operations; foundation for top-k problems |

Combine these with existing binary search, sliding windows, interval merging
and tree traversal. Map/Set-based joins and grouping are also practised in
[data transformations](../data-transformations/README.md) and
[collection drills](../patterns/README.md); a separate hand-written hash table
is not needed for this pass.

For each new task, first implement the normal case and state its invariant.
Then complete the documented empty/duplicate/tie cases and run the focused
check. Checks cover the full contract, rather than separate difficulty modes.
For BFS, practise explaining why marking a vertex on discovery prevents cycles
and why the first discovered route has the fewest edges in an unweighted graph.
For merge sort, explain how choosing the left item on a tie preserves stability.

The existing [bracket task](strings/README.md#valid-parentheses) already uses a
stack. Tree traversal is covered by [the tree exercises](trees/README.md) and
[DFS/BFS ID collection](../data-transformations/README.md#13-collect-ids-with-dfs-and-bfs).
Continue the course's binary-tree and other topics as they arrive.

For broader topic priorities, see the
[Tech Interview Handbook study guide](https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/).

## Practice Loop

1. Read the topic contract and examples. State mutation and invalid-input rules.
2. Implement the starter. Run the focused check from the repository root.
3. Explain your invariant, boundary cases, time and space costs.
4. Compare the reference only after an attempt; repeat later from a clean starter.

    node src/practice/check.mjs practice algorithms/arrays/mergeSortedArrays
    node src/practice/check.mjs reference algorithms/arrays/mergeSortedArrays
    node src/practice/check.mjs reference algorithms

The runner type-checks the selected module under strict TypeScript, then executes
behavior cases. Unfinished starters should fail, while reference checks verify
the answer key. These checks are evidence for the stated contract, not a proof
of every complexity bound or independent mastery. Existing Vitest suites remain
at their original paths and skipped until the chosen exercise is ready; enable
only the suite you are practising.

## Earlier Work

[attempts/legacy](attempts/legacy) preserves all 40 original files byte-for-byte,
including the original READMEs, tests, attempts and incomplete references.
[manifest.json](attempts/legacy/manifest.json) lists each original relative path,
byte count and SHA-256. The original relative path maps directly to the same
path under attempts/legacy. Historical .attempt.ts files are archived there
rather than left alongside the new starters.

The old strings/isPalindrome.js worksheet became strings/isPalindrome.ts.
The wrong deduplication prompt in strings/validParentheses.ts is preserved in
the archive; its active task is now the bracket-stack exercise. The arrays
deduplication task remains separate. Empty factorial/fibonacci worksheets now
have explicit recursive contracts. Archives are excluded from focused checks.
