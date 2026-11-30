// See README.md for the full contract, edge cases and focused check command.
export type TreeNode = { id: string; children?: readonly TreeNode[] }

export function collectIdsDFS(forest: readonly TreeNode[]): string[] {
  const result: string[] = []
  const visit = (nodes: readonly TreeNode[]): void => {
    for (const node of nodes) {
      result.push(node.id)
      if (node.children !== undefined) visit(node.children)
    }
  }
  visit(forest)
  return result
}

export function collectIdsBFS(forest: readonly TreeNode[]): string[] {
  const result: string[] = []
  const queue = [...forest]
  for (let head = 0; head < queue.length; head += 1) {
    const node = queue[head]!
    result.push(node.id)
    if (node.children !== undefined) {
      for (const child of node.children) queue.push(child)
    }
  }
  return result
}
