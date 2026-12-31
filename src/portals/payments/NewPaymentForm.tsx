import { useState, type FormEvent } from 'react';
import { fetchAccounts } from '../../api/accounts';
import { createPayment } from '../../api/payments';
import { ErrorMessage } from '../../components/Feedback';
import payees from '../../data/payees.json';
import { useApi } from '../../lib/useApi';
import type { CreatePaymentRequest, Payment } from '../../types';
import styles from './Payments.module.css';

export const emptyForm: CreatePaymentRequest = {
  fromAccountId: '',
  payee: '',
  amount: '',
  reference: '',
};

interface NewPaymentFormProps {
  form: CreatePaymentRequest;
  onChange: (form: CreatePaymentRequest) => void;
  onCreated: () => void;
}

export function NewPaymentForm({ form, onChange, onCreated }: NewPaymentFormProps) {
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [created, setCreated] = useState<Payment | null>(null);
  const accounts = useApi(fetchAccounts, []);
  const usdAccounts = accounts.data?.filter((account) => account.balance.currency === 'USD');

  function setField(field: keyof CreatePaymentRequest, value: string) {
    onChange({ ...form, [field]: value });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (isSending) return;
    setIsSending(true);
    setError(null);
    setCreated(null);
    try {
      setCreated(await createPayment(form));
      onChange(emptyForm);
      onCreated();
    } catch (failure) {
      setError(failure as Error);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label>
        From account
        <select
          required
          value={form.fromAccountId}
          onChange={(event) => setField('fromAccountId', event.target.value)}
        >
          <option value="">Choose an account</option>
          {usdAccounts?.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Payee
        <select
          required
          value={form.payee}
          onChange={(event) => setField('payee', event.target.value)}
        >
          <option value="">Choose a payee</option>
          {payees.map((payee) => (
            <option key={payee}>{payee}</option>
          ))}
        </select>
      </label>
      <label>
        Amount (USD)
        <input
          required
          inputMode="decimal"
          placeholder="0.00"
          value={form.amount}
          onChange={(event) => setField('amount', event.target.value)}
        />
      </label>
      <label>
        Reference (optional)
        <input
          value={form.reference}
          onChange={(event) => setField('reference', event.target.value)}
        />
      </label>
      <button type="submit" disabled={isSending}>
        {isSending ? 'Sending…' : 'Send payment'}
      </button>

      <div className={styles.message}>
        {accounts.error && <ErrorMessage error={accounts.error} onRetry={accounts.reload} />}
        {error && <ErrorMessage error={error} />}
        {created && <p role="status">Payment {created.id} created.</p>}
      </div>
    </form>
  );
}
