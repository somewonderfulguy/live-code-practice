// See README.md for the full contract, edge cases and focused check command.
export type Payment = { id: number; userId: number; amount: number; status: 'paid' | 'failed' }
export type PaymentSummary = { paymentsCount: number; totalPaid: number }
export type PaymentsByUser = Record<number, PaymentSummary>

export function buildUserPaymentsSummary(payments: readonly Payment[]): PaymentsByUser {
  throw new Error('TODO: implement buildUserPaymentsSummary')
}
