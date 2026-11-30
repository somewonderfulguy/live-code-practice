# Tree and Forest Practice

Practise pre-order depth-first traversal, root-to-node paths and building a
hierarchy from parent references. Functions return fresh output structures
except findNodeById, which intentionally returns the original matching node.
They must not mutate input arrays, nodes or child arrays.

| Order | Starter | APIs | Time | Additional space |
| --- | --- | --- | --- | --- |
| 1 | [findNodeById.ts](findNodeById.ts) | findNodeById, findPathByIdBonus | O(n) | O(h) stack/path |
| 2 | [flattenCategories.ts](flattenCategories.ts) | flattenCategories | O(n + P) | O(h) auxiliary + O(n + P) output |
| 3 | [buildCommentTree.ts](buildCommentTree.ts) | buildCommentTree | O(n) | O(n) |

Here n is the node count, h the maximum depth, and P the total number of
entries across all output paths. Recursive traversal inputs are finite acyclic
forests with depth suitable for the runtime stack. Very deep trees can require
an iterative variant. No cycle detection is required for the nested-input tasks.

    node src/practice/check.mjs practice algorithms/trees/findNodeById
    node src/practice/check.mjs reference algorithms/trees/flattenCategories

## Find a Node and Its Path

FileNode has id/name strings, type 'file' or 'folder', and optional children.
Search roots and siblings left to right, visiting each node before its children
(pre-order DFS). Return the original first matching node by id, or null.
Duplicate ids are permitted: traversal order determines the match. Inspect
children wherever supplied, rather than assuming only folders have them.

The bonus API returns a NEW array of names from its root through that same
first match, or null. A root match produces [root.name]; empty input produces
null for both APIs.

~~~ts
const button = { id: 'button', name: 'Button.tsx', type: 'file' as const }
const tree = [{ id: 'root', name: 'src', type: 'folder' as const, children: [button] }]
findNodeById(tree, 'button') === button // true
findPathByIdBonus(tree, 'button') // ['src', 'Button.tsx']
findNodeById(tree, 'missing') // null
~~~

Keep a path stack while descending and pop it when a branch fails. Copying a
whole ancestor path at every visited node can exceed the stated O(n) search
target; only the final matching path needs to be returned.

## Flatten Categories

Category has id/name strings and optional children. Return every node in
pre-order with id, name, parentId, depth and path. Roots use parentId null and
depth 0. path contains NAMES, including the node itself, from root to current
node. Each result gets its own path array. Missing/empty children are leaves.
Empty input returns [].

The complete original six-node example is:

~~~ts
const categories = [
  { id: 'frontend', name: 'Frontend', children: [
    { id: 'react', name: 'React', children: [{ id: 'nextjs', name: 'Next.js' }] },
    { id: 'vue', name: 'Vue' },
  ] },
  { id: 'backend', name: 'Backend', children: [{ id: 'node', name: 'Node.js' }] },
]
flattenCategories(categories)
// [
//   { id: 'frontend', name: 'Frontend', parentId: null, depth: 0, path: ['Frontend'] },
//   { id: 'react', name: 'React', parentId: 'frontend', depth: 1, path: ['Frontend', 'React'] },
//   { id: 'nextjs', name: 'Next.js', parentId: 'react', depth: 2, path: ['Frontend', 'React', 'Next.js'] },
//   { id: 'vue', name: 'Vue', parentId: 'frontend', depth: 1, path: ['Frontend', 'Vue'] },
//   { id: 'backend', name: 'Backend', parentId: null, depth: 0, path: ['Backend'] },
//   { id: 'node', name: 'Node.js', parentId: 'backend', depth: 1, path: ['Backend', 'Node.js'] },
// ]
~~~

The original prompt showed only three output records for six input nodes.
All six are required. Traversal is O(n), but materializing the paths costs O(P).
For a chain, P is 1+2+...+n, so full output can require O(n squared) time/space.
Describe the output cost rather than promising unconditional O(n).

## Build a Comment Tree

FlatComment is { id: number, parentId: number | null, text: string }.
Return roots and CommentNode children in their original input order, with
children: [] on EVERY leaf. A child may appear before its parent. Make fresh
records; do not attach children to the source objects.

Reject duplicate ids, absent non-null parents and cycles (including a self-parent)
with Error. Do not silently drop orphan nodes. Empty input returns [].

~~~ts
buildCommentTree([
  { id: 2, parentId: 1, text: 'Child' },
  { id: 1, parentId: null, text: 'Root' },
])
// [{ id: 1, parentId: null, text: 'Root', children: [
//   { id: 2, parentId: 1, text: 'Child', children: [] },
// ] }]
~~~

Create all node records in a Map before linking parents/children. Validate
parent chains with cached visit states, so each link is examined only a bounded
number of times. Repeatedly filtering the whole array for each parent's children,
or following every ancestor chain from scratch, can turn O(n) into O(n squared).
The O(n) Map-based target assumes ordinary average-time map access.
