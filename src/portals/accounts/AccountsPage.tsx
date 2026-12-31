import { useState } from 'react';
import { fetchAccounts } from '../../api/accounts';
import { ErrorMessage, Loading } from '../../components/Feedback';
import { formatMoney, totalsByCurrency } from '../../lib/money';
import { useApi } from '../../lib/useApi';
import styles from './Accounts.module.css';
import { TransactionsTable } from './TransactionsTable';

export default function AccountsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { data: accounts, error, reload } = useApi(fetchAccounts, []);

  if (error) return <ErrorMessage error={error} onRetry={reload} />;
  if (!accounts) return <Loading label="Loading accounts…" />;

  const selected = accounts.find((account) => account.id === selectedId) ?? accounts[0];
  const totals = totalsByCurrency(accounts.map((account) => account.balance));

  return (
    <>
      <h1>Accounts</h1>
      <p className="intro">
        Total balance: <strong>{totals.map(formatMoney).join(' and ')}</strong>
      </p>

      <div className={styles.accounts}>
        {accounts.map((account) => (
          <button
            key={account.id}
            type="button"
            className={styles.account}
            aria-pressed={account.id === selected?.id}
            onClick={() => setSelectedId(account.id)}
          >
            <span>{account.name}</span>
            <strong>{formatMoney(account.balance)}</strong>
            <small>
              {account.type}, {account.id}
            </small>
          </button>
        ))}
      </div>

      {selected && (
        <>
          <h2>{selected.name} transactions</h2>
          <TransactionsTable accountId={selected.id} />
        </>
      )}
    </>
  );
}
