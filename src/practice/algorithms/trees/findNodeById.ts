// Pre-order DFS, roots/siblings left to right. Return original first matching node.
// Forest must be finite and acyclic; inspect children when supplied on either node type.
export type FileNode = {
  id: string
  name: string
  type: 'file' | 'folder'
  children?: readonly FileNode[]
}
export function findNodeById(tree: readonly FileNode[], id: string): FileNode | null {
  throw new Error('TODO: implement findNodeById')
}
// Return names from root through matching node, or null; fresh path array.
export function findPathByIdBonus(tree: readonly FileNode[], id: string): string[] | null {
  throw new Error('TODO: implement findPathByIdBonus')
}
