# Complexity Drills

Give time and additional-space complexity, including the returned result.
Explain what n, m or P represents. No runtime code is required.

1. Linear search examines at most n elements and returns an index.
2. Iterative binary search repeatedly halves a sorted array's search interval.
3. Two loops each traverse the same n items, one after the other. Compare with
   one n-item loop nested inside another n-item loop.
4. Joining n users with m profiles first builds a Map of profiles, then returns
   new user records. Assume expected constant-time Map access.
5. Walking a tree visits n nodes and includes a complete ancestor-id path in
   every output record. P is the total number of ids in those output paths.
6. A concurrency-limited mapper processes n items with limit k and stores all
   results in input order. What can you say about memory and wall-clock time
   if task durations differ? State whether task-owned memory is included.

Follow up by deriving complexity from your actual findNodeById,
flattenCategories, mapLimit and cache implementations. Discuss recursion depth,
retained outputs and data-structure assumptions.
