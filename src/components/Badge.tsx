import styles from './Badge.module.css';

type Tone = 'good' | 'warn' | 'bad' | 'neutral';

const tones: Record<string, Tone> = {
  ENABLED: 'good',
  COMPLETED: 'good',
  PENDING: 'warn',
  REJECTED: 'bad',
};

/** Shows an API status such as "PENDING" as a coloured label. */
export function Badge({ status }: { status: string }) {
  const label = status.charAt(0) + status.slice(1).toLowerCase();
  return <span className={`${styles.badge} ${styles[tones[status] ?? 'neutral']}`}>{label}</span>;
}
