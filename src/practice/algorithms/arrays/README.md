# Array Algorithms

Practise prefix sums, read/write pointers, merging, sliding windows and sorted
intervals. Except for the explicitly in-place deduplication API, inputs remain
unchanged. Numeric inputs are finite numbers; sorted-input requirements are
preconditions rather than an invitation to sort first. Normal floating-point
arithmetic applies.

| Order | Starter | APIs | Time | Additional space |
| --- | --- | --- | --- | --- |
| 1 | [runningTotals.ts](runningTotals.ts) | runningTotals, prefixSums | O(n) | O(n) result |
| 2 | [removeDuplicatesFromSortedArray.ts](removeDuplicatesFromSortedArray.ts) | removeDuplicatesFromSortedArray, removeDuplicatesInPlace | O(n) | O(n) result / O(1) |
| 3 | [mergeSortedArrays.ts](mergeSortedArrays.ts) | mergeSortedArrays | O(n + m) | O(n + m) result |
| 4 | [maxSubarraySumOfSizeK.ts](maxSubarraySumOfSizeK.ts) | maxSubarraySumOfSizeK | O(n) | O(1) |
| 5 | [mergeIntervals.ts](mergeIntervals.ts) | mergeIntervals | O(n log n) | O(n) |
| 6 | [twoSum.ts](twoSum.ts) | twoSum | O(n) expected | O(n) lookup |

Use the [practice loop](../README.md). For example:

    node src/practice/check.mjs practice algorithms/arrays/runningTotals
    node src/practice/check.mjs reference algorithms/arrays/runningTotals

## Running Totals

For each DailyValue { date: string, value: number }, produce a new
DailyTotal with the same date/value plus the sum through that record.
Dates are labels: preserve input order and duplicate dates, without sorting.
The original records and array must remain unchanged. Negative values and zero
are valid. Empty input returns a new empty array.

~~~ts
runningTotals([{ date: 'b', value: 10 }, { date: 'a', value: -3 }])
// [{ date: 'b', value: 10, total: 10 }, { date: 'a', value: -3, total: 7 }]
prefixSums([1, -2, 3]) // [1, -1, 2]
prefixSums([]) // []
~~~

Invariant: before producing the next record, total is the sum of all previously
visited values. prefixSums is the same operation over numbers.

## Remove Duplicates From Sorted Input

The input is ascending. The new-array API returns one copy of every distinct
number in ascending order, leaving input unchanged. It must return a fresh array
even for empty or already-distinct input.

The in-place API overwrites the first k slots with the unique values and returns
k. The suffix after k is unspecified; shrinking the physical array is optional.
An empty input returns 0. Do not use a Set or sorting for the O(1)-space variant.

~~~ts
removeDuplicatesFromSortedArray([1, 1, 2, 2, 3]) // [1, 2, 3]
const values = [-2, -2, 0, 1, 1]
const k = removeDuplicatesInPlace(values) // 3
values.slice(0, k) // [-2, 0, 1]
~~~

Read/write invariant: the prefix before the write pointer contains exactly the
distinct values seen so far. Repeated values form adjacent runs.

## Merge Sorted Arrays

Both inputs are ascending and may be empty. Return a new ascending array,
retaining every duplicate. Preserve both inputs. When values tie, taking the
left input first is a useful stable convention.

~~~ts
mergeSortedArrays([1, 1, 3], [1, 2, 2]) // [1, 1, 1, 2, 2, 3]
mergeSortedArrays([], [-3, 4]) // [-3, 4]
~~~

Two pointers track the next unused values. Once one input ends, append the rest
of the other. Sorting the concatenation misses the linear-time target.

## Maximum Sum of a Window of Size K

Return the largest sum among contiguous windows of exactly k entries.
Return null for noninteger k, k <= 0 or k > input.length, including NaN/Infinity.
All-negative arrays are valid: initialize the best sum from a real window,
not zero. Do not mutate input.

~~~ts
maxSubarraySumOfSizeK([2, 1, 5, 1, 3, 2], 3) // 9
maxSubarraySumOfSizeK([-1, -2, -3], 2) // -3
maxSubarraySumOfSizeK([1, 2], 3) // null
maxSubarraySumOfSizeK([], 1) // null
~~~

Sliding invariant: subtract the value leaving the window and add the value
entering it. Avoid summing all k entries again for every position.

## Merge Intervals

Each interval has finite start/end and start <= end. Reject an invalid interval
with RangeError. Input may be unsorted; return fresh records sorted by start.
Both overlapping AND touching closed intervals merge. Never mutate the original
array or interval objects. Empty input returns [].

~~~ts
mergeIntervals([{ start: 5, end: 7 }, { start: 1, end: 3 }, { start: 2, end: 4 }])
// [{ start: 1, end: 4 }, { start: 5, end: 7 }]
mergeIntervals([{ start: 1, end: 4 }, { start: 4, end: 5 }])
// [{ start: 1, end: 5 }]
~~~

After sorting, only the last output interval can overlap the next one. Check
nested intervals, equal endpoints, a zero-length interval and separated groups.
The copying and output use O(n) space; sorting costs O(n log n).

## Two Sum

Implement `twoSum(numbers, target): [number, number] | null`. Return the indices
of two distinct input entries whose sum is the target, or null if none exists.
Do not sort or mutate the input: the answer uses original indices.

For this task, values and target are safe integers, and relevant arithmetic
stays within the safe-integer range. Arbitrary JSON validation and approximate
floating-point matching are outside the contract.

~~~ts
twoSum([2, 7, 11, 15], 9) // [0, 1]
twoSum([3, 3], 6) // [0, 1]
twoSum([1, 2, 3, 4], 5) // [1, 2]
twoSum([3], 6) // null: the same index cannot be used twice
twoSum([], 0) // null
~~~

Scan left to right. Return the first match by second index; if several earlier
entries match, use the earliest first index. Zero and negative values are valid.
Remember the earliest index for each previous value, checking its complement
before inserting the current entry.

Target O(n) time and O(n) lookup space with ordinary average-time Map access.
The invariant is that the lookup contains only entries before the current index.

    node src/practice/check.mjs practice algorithms/arrays/twoSum
    node src/practice/check.mjs reference algorithms/arrays/twoSum
