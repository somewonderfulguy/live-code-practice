// See README.md for the full contract, edge cases and focused check command.
export type Payment = { id: number; userId: number; amount: number; status: 'paid' | 'failed' }
export type PaymentSummary = { paymentsCount: number; totalPaid: number }
export type PaymentsByUser = Record<number, PaymentSummary>

export function buildUserPaymentsSummary(payments: readonly Payment[]): PaymentsByUser {
  const result: PaymentsByUser = {}
  for (const payment of payments) {
    const summary = result[payment.userId] ?? { paymentsCount: 0, totalPaid: 0 }
    summary.paymentsCount += 1
    if (payment.status === 'paid') summary.totalPaid += payment.amount
    result[payment.userId] = summary
  }
  return result
}
