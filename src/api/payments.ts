import accounts from '../data/accounts.json';
import data from '../data/payments.json';
import type { CreatePaymentRequest, Payment } from '../types';
import { respond } from './respond';

let payments = data as Payment[];

/**
 * Matches any part of a payment number, payee or reference, ignoring case.
 * A one-letter search is slow, as it can be on a real server, because it matches so much.
 */
export function fetchPayments(search: string) {
  const text = search.trim().toLowerCase();
  return respond(
    () =>
      payments.filter(({ id, payee, reference }) =>
        [id, payee, reference].some((value) => value.toLowerCase().includes(text)),
      ),
    text.length === 1 ? 3000 : undefined,
  );
}

export function createPayment({ fromAccountId, payee, amount, reference }: CreatePaymentRequest) {
  return respond(() => {
    const account = accounts.find((candidate) => candidate.id === fromAccountId);
    if (account?.balance.currency !== 'USD') throw new Error('Choose a US dollar account to pay from');
    if (!/^\d{1,9}(\.\d{1,2})?$/.test(amount) || Number(amount) === 0) {
      throw new Error('Amount must be more than zero, with at most two decimals');
    }

    const payment: Payment = {
      id: `PAY-${1001 + payments.length}`,
      fromAccountId,
      payee,
      amount: { amount: Number(amount).toFixed(2), currency: 'USD' },
      reference,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };
    payments = [payment, ...payments];
    return payment;
  });
}
