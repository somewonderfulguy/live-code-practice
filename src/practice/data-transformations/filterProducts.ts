export type Product = {
  id: number
  title: string
  category: 'tech' | 'books' | 'clothes'
  price: number
  rating: number
  inStock: boolean
}
export type ProductFilters = {
  query?: string
  category?: Product['category']
  minPrice?: number
  maxPrice?: number
  inStockOnly?: boolean
  sortBy?: 'price' | 'rating' | 'title'
  sortDirection?: 'asc' | 'desc'
}

/**
 * Return the products that satisfy every active filter, then optionally sort
 * the matches. Always return a fresh array containing the original objects.
 * Leave the inputs untouched.
 *
 * - Trim `query` and look for it anywhere in the title, ignoring case.
 *   An empty or whitespace-only query matches every title.
 * - Match `category` exactly. Include both price bounds. If `minPrice` exceeds
 *   `maxPrice`, return `[]`. Only `inStockOnly: true` excludes unavailable items.
 * - Without `sortBy`, keep input order even if a direction was supplied.
 *   Sort price and rating numerically. Compare lowercased titles with `<`
 *   and `>`. Default to ascending and keep ties in input order either way.
 *
 * @throws RangeError if either supplied price bound is NaN or infinite,
 * even when the product list is empty.
 *
 * @example
 * ```ts
 * const book = { category: 'books', inStock: true } as const
 * const products = [
 *   { ...book, id: 1, title: 'React Guide', price: 30, rating: 4.8 },
 *   { ...book, id: 2, title: 'CSS Guide', price: 25, rating: 5, inStock: false },
 *   { ...book, id: 3, title: 'JS Guide', price: 40, rating: 4.9 },
 * ]
 * const matches = filterProducts(products, {
 *   query: ' GUIDE ', maxPrice: 40, inStockOnly: true,
 *   sortBy: 'rating', sortDirection: 'desc',
 * })
 * matches.map(product => product.id) // [3, 1]
 * filterProducts(products, { minPrice: 50, maxPrice: 30 }) // []
 * ```
 *
 * @remarks
 * For n products and m matches, aim for O(n + m log m) comparisons plus
 * title processing and O(n + m) space. Skip sorting when no key is supplied.
 */
export function filterProducts(products: readonly Product[], filters: ProductFilters): Product[] {
  throw new Error('TODO: implement filterProducts')
}

// Check your work with `node src/practice/check.mjs practice data-transformations/filterProducts`.
