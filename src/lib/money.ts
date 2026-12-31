import type { Money } from '../types';

export function formatMoney({ amount, currency }: Money): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(Number(amount));
}

/** Adds up amounts, giving one total per currency. Works in whole cents to stay exact. */
export function totalsByCurrency(amounts: Money[]): Money[] {
  const cents = new Map<string, number>();
  for (const { amount, currency } of amounts) {
    cents.set(currency, (cents.get(currency) ?? 0) + Math.round(Number(amount) * 100));
  }
  return [...cents].map(([currency, total]) => ({ amount: (total / 100).toFixed(2), currency }));
}
