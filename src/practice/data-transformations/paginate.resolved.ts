// See README.md for the full contract, edge cases and focused check command.
export type PaginatedResult<T> = {
  items: T[]
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export function paginate<T>(
  items: readonly T[],
  page: number,
  pageSize: number,
): PaginatedResult<T> {
  if (!Number.isSafeInteger(page)) throw new RangeError('Invalid page')
  if (!Number.isSafeInteger(pageSize) || pageSize < 1) throw new RangeError('Invalid pageSize')
  const currentPage = Math.max(1, page)
  const totalPages = Math.ceil(items.length / pageSize)
  const start = (currentPage - 1) * pageSize
  return {
    items: items.slice(start, start + pageSize),
    page: currentPage,
    pageSize,
    totalItems: items.length,
    totalPages,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: totalPages > 0 && currentPage > 1,
  }
}
