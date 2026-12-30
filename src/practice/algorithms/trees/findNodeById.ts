export type FileNode = {
  id: string
  name: string
  type: 'file' | 'folder'
  children?: readonly FileNode[]
}

/**
 * Search a forest of files and folders by ID. Return the original first
 * matching node, or `null` if the forest is empty or no node matches.
 *
 * - Visit each node before its children in depth-first order. Traverse
 *   roots and siblings from left to right. IDs can repeat.
 * - Inspect `children` on either type of node when present. Assume a finite,
 *   acyclic forest. Leave the nodes and arrays unchanged.
 *
 * @example
 * ```ts
 * const button: FileNode = { id: 'btn', name: 'Button.tsx', type: 'file' }
 * const tree: FileNode[] = [
 *   { id: 'root', name: 'src', type: 'folder', children: [button] },
 *   { id: 'btn', name: 'Other.tsx', type: 'file' },
 * ]
 * findNodeById(tree, 'btn') === button // true
 * findNodeById(tree, 'missing') // null
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(h) extra space for n nodes and tree height h.
 */
export function findNodeById(tree: readonly FileNode[], id: string): FileNode | null {
  throw new Error('TODO: implement findNodeById')
}

/**
 * Return a fresh array of names from the root through the first matching
 * node in the same depth-first order. Include the match itself. A root
 * match gives one name. A missing ID or empty forest gives `null`.
 *
 * @example
 * ```ts
 * const tree: FileNode[] = [{
 *   id: 'root', name: 'src', type: 'folder',
 *   children: [{ id: 'btn', name: 'Button.tsx', type: 'file' }],
 * }]
 * findPathByIdBonus(tree, 'btn') // ['src', 'Button.tsx']
 * findPathByIdBonus(tree, 'root') // ['src']
 * findPathByIdBonus([], 'root') // null
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(h) space including the path. Avoid copying the
 * entire path at every step.
 */
export function findPathByIdBonus(tree: readonly FileNode[], id: string): string[] | null {
  throw new Error('TODO: implement findPathByIdBonus')
}

// Check both functions with `node src/practice/check.mjs practice algorithms/trees/findNodeById`.
