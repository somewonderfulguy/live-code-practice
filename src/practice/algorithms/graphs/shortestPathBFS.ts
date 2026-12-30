export type Graph = ReadonlyMap<string, readonly string[]>

/**
 * Use breadth-first search to return a path with the fewest edges from
 * `start` to `target` in a directed, unweighted graph. Return a new array
 * including both endpoints. Leave the graph and neighbor arrays unchanged.
 *
 * - Each map key lists its outgoing neighbors. Every vertex is a key,
 *   including vertices with no outgoing edges. An empty string is a valid ID.
 * - Break ties by the order BFS discovers paths, visiting neighbors in
 *   their listed order. The order of map keys has no effect.
 * - Return `null` if either endpoint is missing or no path exists.
 *   A known vertex has a path of length zero to itself.
 * - Handle cycles, self-loops and repeated edges. Mark vertices when you
 *   enqueue them and track parents to reconstruct the winning path once.
 *
 * @example
 * ```ts
 * const graph: Graph = new Map([
 *   ['a', ['c', 'b']],
 *   ['b', ['d']],
 *   ['c', ['a', 'd']],
 *   ['d', []],
 * ])
 * shortestPathBFS(graph, 'a', 'd') // ['a', 'c', 'd']
 * shortestPathBFS(graph, 'd', 'a') // null
 * shortestPathBFS(graph, 'd', 'd') // ['d']
 * shortestPathBFS(graph, 'x', 'x') // null
 * ```
 *
 * @remarks
 * Both routes to `d` take two edges. The route through `c` wins because
 * `c` appears first in the neighbor list for `a`. For V discovered vertices
 * and E inspected edges, aim for O(V + E) time and O(V) space.
 */
export function shortestPathBFS(_graph: Graph, _start: string, _target: string): string[] | null {
  throw new Error('TODO: implement shortestPathBFS')
}

// Check your work with `node src/practice/check.mjs practice algorithms/graphs/shortestPathBFS`.
