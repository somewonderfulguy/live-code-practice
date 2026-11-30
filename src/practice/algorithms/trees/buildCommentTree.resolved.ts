// Build fresh nodes with children arrays; preserve root/sibling input order. Reject duplicate ids, missing parents and cycles.
// See this topic README for examples, edge cases and complexity.
export type FlatComment = { id: number; parentId: number | null; text: string }
export type CommentNode = FlatComment & { children: CommentNode[] }
export function buildCommentTree(comments: readonly FlatComment[]): CommentNode[] {
  const nodes = new Map<number, CommentNode>()
  for (const comment of comments) {
    if (nodes.has(comment.id)) throw new Error('Duplicate comment id')
    nodes.set(comment.id, { ...comment, children: [] })
  }
  for (const comment of comments) {
    if (comment.parentId !== null && !nodes.has(comment.parentId)) throw new Error('Missing parent')
  }
  // Follow parent chains once each. Grey means in this chain, black means verified.
  const state = new Map<number, number>()
  for (const comment of comments) {
    const chain: number[] = []
    let node: CommentNode | undefined = nodes.get(comment.id)
    while (node && state.get(node.id) !== 2) {
      if (state.get(node.id) === 1) throw new Error('Cyclic parent relation')
      state.set(node.id, 1)
      chain.push(node.id)
      node = node.parentId === null ? undefined : nodes.get(node.parentId)
    }
    for (const id of chain) state.set(id, 2)
  }
  const roots: CommentNode[] = []
  for (const comment of comments) {
    const node = nodes.get(comment.id)!
    if (comment.parentId === null) roots.push(node)
    else nodes.get(comment.parentId)!.children.push(node)
  }
  return roots
}
