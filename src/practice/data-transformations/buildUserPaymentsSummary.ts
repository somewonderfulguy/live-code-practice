export type Payment = { id: number; userId: number; amount: number; status: 'paid' | 'failed' }
export type PaymentSummary = { paymentsCount: number; totalPaid: number }
export type PaymentsByUser = Record<number, PaymentSummary>

/**
 * Group payments by `userId`. Return a fresh plain object with a
 * `{ paymentsCount, totalPaid }` summary for each user in the input.
 *
 * - Count every row, including failed payments and repeated payment IDs.
 * - Add only `'paid'` amounts to the total. Include zero and negative amounts.
 * - A user with only failed payments has a total of zero. Leave the input
 *   array and its records untouched.
 *
 * @example
 * ```ts
 * buildUserPaymentsSummary([
 *   { id: 1, userId: 7, amount: 100, status: 'paid' },
 *   { id: 1, userId: 7, amount: -20, status: 'paid' },
 *   { id: 2, userId: 7, amount: 50, status: 'failed' },
 *   { id: 3, userId: 8, amount: 12, status: 'failed' },
 * ])
 * // {
 * //   7: { paymentsCount: 3, totalPaid: 80 },
 * //   8: { paymentsCount: 1, totalPaid: 0 },
 * // }
 *
 * buildUserPaymentsSummary([]) // {}
 * ```
 *
 * @remarks
 * Aim for O(n) time and O(k) result space for n payments and k distinct users.
 */
export function buildUserPaymentsSummary(payments: readonly Payment[]): PaymentsByUser {
  throw new Error('TODO: implement buildUserPaymentsSummary')
}

// Check your work with `node src/practice/check.mjs practice data-transformations/buildUserPaymentsSummary`.
