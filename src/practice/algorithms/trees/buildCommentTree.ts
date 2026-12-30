export type FlatComment = { id: number; parentId: number | null; text: string }
export type CommentNode = FlatComment & { children: CommentNode[] }

/**
 * Turn a flat list of comments into a tree of replies. Return the roots
 * (`parentId === null`), with each reply nested under its direct parent.
 *
 * - A reply can appear before its parent. Preserve the input order of
 *   roots and the input order of siblings under each parent.
 * - Copy each comment's fields into a new node with its own `children`
 *   array. Leaves have `children: []`. Keep the original input unchanged.
 *
 * @throws Error for duplicate IDs, a missing non-null parent or a cycle,
 * including a comment that names itself as its parent.
 *
 * @example
 * ```ts
 * buildCommentTree([
 *   { id: 2, parentId: 1, text: 'First reply' },
 *   { id: 1, parentId: null, text: 'Question' },
 *   { id: 3, parentId: 1, text: 'Second reply' },
 * ])
 * // [{
 * //   id: 1, parentId: null, text: 'Question',
 * //   children: [
 * //     { id: 2, parentId: 1, text: 'First reply', children: [] },
 * //     { id: 3, parentId: 1, text: 'Second reply', children: [] },
 * //   ],
 * // }]
 * buildCommentTree([]) // []
 * ```
 *
 * @remarks
 * Aim for O(n) expected time, including validation, and O(n) space.
 */
export function buildCommentTree(comments: readonly FlatComment[]): CommentNode[] {
  throw new Error('TODO: implement buildCommentTree')
}

// Check your work with `node src/practice/check.mjs practice algorithms/trees/buildCommentTree`.
