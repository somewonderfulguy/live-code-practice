// Flatten a finite acyclic forest in pre-order. Names form independent root-to-node paths; roots have depth 0/parentId null.
// See this topic README for examples, edge cases and complexity.
export type Category = { id: string; name: string; children?: readonly Category[] }
export type FlatCategory = {
  id: string
  name: string
  parentId: string | null
  depth: number
  path: string[]
}
export function flattenCategories(categories: readonly Category[]): FlatCategory[] {
  const result: FlatCategory[] = []
  const path: string[] = []
  const visit = (nodes: readonly Category[], parentId: string | null): void => {
    for (const node of nodes) {
      path.push(node.name)
      result.push({ id: node.id, name: node.name, parentId, depth: path.length - 1, path: [...path] })
      visit(node.children ?? [], node.id)
      path.pop()
    }
  }
  visit(categories, null)
  return result
}
