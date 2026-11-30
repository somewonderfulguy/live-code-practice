// Build fresh nodes with children arrays; preserve root/sibling input order. Reject duplicate ids, missing parents and cycles.
// See this topic README for examples, edge cases and complexity.
export type FlatComment = { id: number; parentId: number | null; text: string }
export type CommentNode = FlatComment & { children: CommentNode[] }
export function buildCommentTree(comments: readonly FlatComment[]): CommentNode[] {
  throw new Error('TODO: implement buildCommentTree')
}
