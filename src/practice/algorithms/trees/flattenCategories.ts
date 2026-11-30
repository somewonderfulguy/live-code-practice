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
  throw new Error('TODO: implement flattenCategories')
}
