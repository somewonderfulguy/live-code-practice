export type Graph = ReadonlyMap<string, readonly string[]>

export function shortestPathBFS(graph: Graph, start: string, target: string): string[] | null {
  if (!graph.has(start) || !graph.has(target)) return null

  // A parent entry also means "discovered": record it before enqueueing so a
  // cycle or repeated edge cannot enqueue the same vertex a second time.
  const parents = new Map<string, string | null>([[start, null]])
  const queue = [start]
  for (let head = 0; head < queue.length; head += 1) {
    const vertex = queue[head]!
    if (vertex === target) {
      const path: string[] = []
      for (let current: string | null = target; current !== null; current = parents.get(current)!) {
        path.push(current)
      }
      return path.reverse()
    }
    // Every neighbor exists as a map key under the input contract.
    for (const neighbor of graph.get(vertex)!) {
      if (parents.has(neighbor)) continue
      parents.set(neighbor, vertex)
      queue.push(neighbor)
    }
  }
  return null
}
