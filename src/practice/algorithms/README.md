# Algorithms Practice

Build an implementation from a precise contract, explain its invariant and
complexity, and check its behavior before reading the answer. Every task has a
typed .ts starter and a matching self-contained .resolved.ts reference. Starter
bodies deliberately throw TODO errors. Bonus APIs listed in each topic are part
of that file's check.

## Recommended Order

| Order | Topic | Exercise order |
| --- | --- | --- |
| 1 | [Arrays](arrays/README.md) | runningTotals, removeDuplicatesFromSortedArray, mergeSortedArrays, maxSubarraySumOfSizeK, mergeIntervals |
| 2 | [Strings](strings/README.md) | isPalindrome, validParentheses, longestSubstringWithoutRepeatingChars |
| 3 | [Searching](searching/README.md) | linearSearch, binarySearch, twoCrystalBalls |
| 4 | [Sorting](sorting/README.md) | bubbleSort |
| 5 | [Recursion](recursion/README.md) | factorial, fibonacci |
| 6 | [Trees](trees/README.md) | findNodeById, flattenCategories, buildCommentTree |

This is an order for these existing tasks, not a prerequisite to every frontend
exercise. Move between algorithms and practical UI/data tasks.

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
