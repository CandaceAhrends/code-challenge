/** The shapes of the data in src/data. */

/** A decimal string such as "1250.00", plus an ISO currency code. */
export interface Money {
  amount: string;
  currency: string;
}

export interface Page<T> {
  items: T[];
  /** Starts at 1. */
  page: number;
  size: number;
  total: number;
}

export interface Portal {
  id: string;
  name: string;
  description: string;
  /** Path of the portal in this UI. */
  route: string;
  owner: string;
  enabled: boolean;
}

export interface Account {
  id: string;
  name: string;
  type: string;
  balance: Money;
}

export interface Transaction {
  id: string;
  accountId: string;
  /** A calendar date with no time zone, such as "2026-12-01". */
  bookingDate: string;
  description: string;
  /** Negative when money goes out. */
  amount: Money;
}

export interface Payment {
  id: string;
  fromAccountId: string;
  payee: string;
  amount: Money;
  reference: string;
  status: 'PENDING' | 'COMPLETED' | 'REJECTED';
  /** A UTC timestamp, such as "2026-12-01T15:30:00Z". */
  createdAt: string;
}

export interface CreatePaymentRequest {
  fromAccountId: string;
  payee: string;
  amount: string;
  reference: string;
}

export type Role = 'viewer' | 'admin';
