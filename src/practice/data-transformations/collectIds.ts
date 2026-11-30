// See README.md for the full contract, edge cases and focused check command.
export type TreeNode = { id: string; children?: readonly TreeNode[] }

export function collectIdsDFS(forest: readonly TreeNode[]): string[] {
  throw new Error('TODO: implement collectIds')
}

export function collectIdsBFS(forest: readonly TreeNode[]): string[] {
  throw new Error('TODO: implement companion exercise')
}
