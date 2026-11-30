export type FileNode = {
  id: string
  name: string
  type: 'file' | 'folder'
  children?: readonly FileNode[]
}
export function findNodeById(tree: readonly FileNode[], id: string): FileNode | null {
  for (const node of tree) {
    if (node.id === id) return node
    const found = findNodeById(node.children ?? [], id)
    if (found) return found
  }
  return null
}
export function findPathByIdBonus(tree: readonly FileNode[], id: string): string[] | null {
  const path: string[] = []
  const visit = (nodes: readonly FileNode[]): boolean => {
    for (const node of nodes) {
      path.push(node.name)
      if (node.id === id || visit(node.children ?? [])) return true
      path.pop()
    }
    return false
  }
  return visit(tree) ? [...path] : null
}
