import { memo, useState } from 'react';
import { fetchPayments } from '../../api/payments';
import { Badge } from '../../components/Badge';
import { Empty, ErrorMessage, Loading } from '../../components/Feedback';
import { RenderCount } from '../../components/RenderCount';
import { formatDateTime } from '../../lib/dates';
import { formatMoney } from '../../lib/money';
import { useApi } from '../../lib/useApi';
import type { Payment } from '../../types';
import { emptyForm, NewPaymentForm } from './NewPaymentForm';
import styles from './Payments.module.css';

type SortOrder = 'newest' | 'amount';

function sortPayments(payments: Payment[], order: SortOrder): Payment[] {
  return [...payments].sort((a, b) =>
    order === 'amount'
      ? Number(b.amount.amount) - Number(a.amount.amount)
      : b.createdAt.localeCompare(a.createdAt),
  );
}

export default function PaymentsPage() {
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState('');
  const [order, setOrder] = useState<SortOrder>('newest');
  const { data: payments, error, reload } = useApi(() => fetchPayments(search), [search]);
  const sorted = payments && sortPayments(payments, order);

  return (
    <>
      <h1>Payments</h1>
      <p className="intro">New payments stay pending until they settle.</p>
      <NewPaymentForm form={form} onChange={setForm} onCreated={reload} />

      <h2>All payments</h2>
      <div className={styles.filters}>
        <input
          type="search"
          aria-label="Search payments"
          placeholder="Search by payee, reference or number"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <label>
          Sort by
          <select value={order} onChange={(event) => setOrder(event.target.value as SortOrder)}>
            <option value="newest">Newest first</option>
            <option value="amount">Highest amount first</option>
          </select>
        </label>
      </div>
      {error ? (
        <ErrorMessage error={error} onRetry={reload} />
      ) : sorted ? (
        <PaymentsTable payments={sorted} />
      ) : (
        <Loading label="Loading payments…" />
      )}
    </>
  );
}

const PaymentsTable = memo(function PaymentsTable({ payments }: { payments: Payment[] }) {
  if (payments.length === 0) return <Empty>No payments match your search.</Empty>;

  return (
    <>
      <RenderCount />
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Payment</th>
              <th>Created (New York)</th>
              <th>From</th>
              <th>Payee</th>
              <th>Reference</th>
              <th>Status</th>
              <th className="number">Amount</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td>{payment.id}</td>
                <td>{formatDateTime(payment.createdAt)}</td>
                <td>{payment.fromAccountId}</td>
                <td>{payment.payee}</td>
                <td>{payment.reference}</td>
                <td>
                  <Badge status={payment.status} />
                </td>
                <td className="number">{formatMoney(payment.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
});
