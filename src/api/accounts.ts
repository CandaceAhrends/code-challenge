import accounts from '../data/accounts.json';
import transactions from '../data/transactions.json';
import type { Account, Page, Transaction } from '../types';
import { respond } from './respond';

export function fetchAccounts() {
  return respond<Account[]>(() => accounts);
}

/** One page of an account's transactions, newest first. Pages start at 1. */
export function fetchTransactions(accountId: string, page: number, size: number) {
  return respond<Page<Transaction>>(() => {
    const all = transactions.filter((transaction) => transaction.accountId === accountId);
    return { items: all.slice((page - 1) * size, page * size), page, size, total: all.length };
  });
}
