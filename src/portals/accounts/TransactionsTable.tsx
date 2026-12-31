import { useState } from 'react';
import { fetchTransactions } from '../../api/accounts';
import { Empty, ErrorMessage, Loading } from '../../components/Feedback';
import { formatDate } from '../../lib/dates';
import { formatMoney } from '../../lib/money';
import { useApi } from '../../lib/useApi';
import styles from './Accounts.module.css';

const PAGE_SIZE = 10;

export function TransactionsTable({ accountId }: { accountId: string }) {
  const [page, setPage] = useState(1);
  const { data, error, reload } = useApi(
    () => fetchTransactions(accountId, page, PAGE_SIZE),
    [accountId, page],
  );

  if (error) return <ErrorMessage error={error} onRetry={reload} />;
  if (!data) return <Loading label="Loading transactions…" />;
  if (data.total === 0) return <Empty>No transactions yet.</Empty>;

  const pageCount = Math.ceil(data.total / PAGE_SIZE);

  return (
    <>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Transaction</th>
              <th className="number">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((transaction) => (
              <tr key={transaction.id}>
                <td>{formatDate(transaction.bookingDate)}</td>
                <td>{transaction.description}</td>
                <td>{transaction.id}</td>
                <td className="number">{formatMoney(transaction.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.pager}>
        <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>
          Page {page} of {pageCount} ({data.total} transactions)
        </span>
        <button type="button" disabled={page >= pageCount} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </>
  );
}
