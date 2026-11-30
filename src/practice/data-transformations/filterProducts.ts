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
  throw new Error('TODO: implement filterProducts')
}
