// See README.md for the full contract, edge cases and focused check command.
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

export function filterProducts(products: readonly Product[], filters: ProductFilters): Product[] {
  for (const bound of [filters.minPrice, filters.maxPrice]) {
    if (bound !== undefined && !Number.isFinite(bound)) throw new RangeError('Invalid price bound')
  }
  const query = (filters.query ?? '').trim().toLowerCase()
  const result = products.filter((product) =>
    product.title.toLowerCase().includes(query) &&
    (filters.category === undefined || product.category === filters.category) &&
    (filters.minPrice === undefined || product.price >= filters.minPrice) &&
    (filters.maxPrice === undefined || product.price <= filters.maxPrice) &&
    (!filters.inStockOnly || product.inStock),
  )
  const sortBy = filters.sortBy
  if (sortBy === undefined) return result
  const direction = filters.sortDirection === 'desc' ? -1 : 1
  return result.sort((a, b) => {
    const left = sortBy === 'title' ? a.title.toLowerCase() : a[sortBy]
    const right = sortBy === 'title' ? b.title.toLowerCase() : b[sortBy]
    return (left < right ? -1 : left > right ? 1 : 0) * direction
  })
}
