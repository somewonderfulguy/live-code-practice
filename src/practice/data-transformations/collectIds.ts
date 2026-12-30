export type TreeNode = { id: string; children?: readonly TreeNode[] }

/**
 * Collect IDs from a forest using recursive depth-first traversal. Visit a
 * node before its children and finish its whole subtree before moving on to
 * the next sibling or root. Follow array order from left to right.
 *
 * For both traversals, assume a finite forest without cycles. Missing and
 * empty `children` both mean a leaf. Keep repeated IDs and visit shared
 * subtrees each time they occur. Return a fresh array and leave the forest
 * unchanged. An empty forest gives `[]`.
 *
 * @example
 * ```ts
 * const forest = [
 *   { id: 'a', children: [{ id: 'a1', children: [{ id: 'x' }] }, { id: 'a2' }] },
 *   { id: 'b', children: [{ id: 'b1' }] },
 * ]
 * collectIdsDFS(forest) // ['a', 'a1', 'x', 'a2', 'b', 'b1']
 * collectIdsBFS(forest) // ['a', 'b', 'a1', 'a2', 'b1', 'x']
 * ```
 *
 * @remarks
 * Aim for O(n) time and result space for n visits, plus O(h) call stack
 * space for a forest of height h.
 */
export function collectIdsDFS(forest: readonly TreeNode[]): string[] {
  throw new Error('TODO: implement collectIds')
}

/**
 * Collect the same IDs iteratively in breadth-first order. Visit all roots
 * first, then all their children, continuing one level at a time. Within a
 * level, preserve parent order and each parent's child order.
 *
 * @example
 * ```ts
 * const forest = [{ id: 'a', children: [{ id: 'b' }] }, { id: 'b' }]
 * collectIdsBFS(forest) // ['a', 'b', 'b']
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(n) space including the queue and result. Avoid
 * repeatedly shifting a large array.
 */
export function collectIdsBFS(forest: readonly TreeNode[]): string[] {
  throw new Error('TODO: implement companion exercise')
}

// Check both functions with `node src/practice/check.mjs practice data-transformations/collectIds`.
