# Complexity Drill References

1. **Linear search:** O(n) worst-case time, O(1) additional space. A first-item
   match is an O(1) best case; the scalar result occupies constant space.
2. **Iterative binary search:** O(log n) worst-case comparisons, O(1) additional
   space. A recursive version also uses stack space unless calls are actually
   eliminated by the runtime.
3. **Sequential loops:** O(n + n) = O(n). **Nested loops:** O(n²) when the full
   inner traversal runs for every outer item. Inspect their dependency, not
   just the number of loop statements.
4. **Indexed join:** expected O(n + m) time, O(m) lookup storage and O(n) returned
   records, for O(n + m) total additional storage. Repeated full profile searches
   can cost O(nm). Hash access is an assumption, not a universal worst-case
   guarantee for every map implementation.
5. **Tree with full paths:** O(n + P) time and O(n + P) returned-output space.
   The traversal also uses stack/frontier storage according to shape and
   strategy. P can be quadratic for a chain; account for constructing paths.
6. **Limited concurrency:** ordered results cost O(n); up to min(k, n) workers
   add O(min(k, n)) bookkeeping. Account for task-owned memory separately.
   Scheduling overhead can be O(n), but wall-clock time also depends on task
   durations. A long task may dominate. Sum of durations divided by k is an
   idealized lower bound for independent tasks, not a guaranteed running time.
