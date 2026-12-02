# Graph Practice

| Priority | Size | Starter | Reference | Focus |
| --- | --- | --- | --- | --- |
| P1 — High | Medium | [shortestPathBFS.ts](shortestPathBFS.ts) | [shortestPathBFS.resolved.ts](shortestPathBFS.resolved.ts) | Unweighted shortest paths, visited vertices and parent reconstruction |

## Find an unweighted shortest path

Implement `shortestPathBFS(graph, start, target): string[] | null`.

```ts
export type Graph = ReadonlyMap<string, readonly string[]>

const graph: Graph = new Map([
  ['start', ['long', 'short']],
  ['long', ['middle']],
  ['middle', ['target']],
  ['short', ['target']],
  ['target', []],
])

shortestPathBFS(graph, 'start', 'target') // ['start', 'short', 'target']
shortestPathBFS(graph, 'target', 'start') // null: the graph is directed
shortestPathBFS(graph, 'target', 'target') // ['target']
```

### Contract

- The graph is a directed adjacency list. Every vertex, including a sink with
  no outgoing edges, exists as a map key. Every listed neighbor also exists as a
  key. These are input assumptions; a full validation scan is not required.
- Vertex IDs are strings, including the empty string. Neighbor arrays define
  traversal order. Cycles, self-loops, repeated edges and disconnected vertices
  are allowed.
- Return a path with the fewest edges, including both endpoints. If several
  shortest paths exist, return the one discovered first by BFS following each
  neighbor array's input order. Map key order does not break ties.
- Return `null` if either endpoint is absent or no path exists. A known vertex
  has the zero-edge path `[start]` to itself; an unknown vertex does not.
- Do not mutate the map or its neighbor arrays. Return a new path array for
  each successful call.
- An undirected graph uses the same representation with both directions of
  each edge listed explicitly.

For `a → [b, c]`, `b → [target]`, `c → [target]`, the result from `a` to `target`
is `['a', 'b', 'target']`. Reversing only `a`'s neighbor order selects the route
through `c` instead. A first DFS result need not be a shortest path.

### Approach and invariant

Use a queue with a head index rather than repeated `shift()` calls. Mark a
vertex visited when enqueueing it, and record the vertex that first discovered
it in a parent map. The start has no parent. A vertex must be enqueued at most
once, even when multiple edges or cycles lead to it.

The queue processes vertices in nondecreasing distance from the start. The
first parent recorded for a vertex therefore belongs to a shortest path.
Reconstruct the target's path once by following parents backwards, then reverse
that output. Do not carry and copy a whole path for every queued vertex.

Implement this exercise directly; do not import an unfinished Queue starter.

### Practice in stages

1. **Core:** discover a path with BFS, preserve neighbor order, and reconstruct
   it using parents. Explain why the first DFS path can be longer.
2. **Follow-up:** handle unknown endpoints, the zero-edge path, cycles,
   self-loops, repeated edges and disconnected components without mutation.

These stages share one complete contract and one check. Passing the check
requires both stages. Weighted paths and Dijkstra's algorithm are outside this
exercise.

### Complexity and checks

With `Vr` discovered vertices and `Er` inspected adjacency entries, target
`O(Vr + Er)` time and `O(Vr)` auxiliary/output space, assuming average constant
Map lookup. Path reconstruction is at most `O(Vr)` work. Early termination may
leave much of the graph unvisited; no global validation scan is needed. The
usual whole-graph upper bound is `O(V + E)` time and `O(V)` space.

Run from the repository root:

```bash
node src/practice/check.mjs practice algorithms/graphs/shortestPathBFS
node src/practice/check.mjs reference algorithms/graphs/shortestPathBFS
```

The behavioral checks cover shortest-path selection, deterministic ties,
directed and undirected graphs, cycles, repeated edges, absent endpoints,
isolated vertices, a long chain and unchanged input collections. They verify
behavior; explain the traversal invariant and complexity separately.
