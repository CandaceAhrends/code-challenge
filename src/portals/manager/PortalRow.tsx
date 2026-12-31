import { memo } from 'react';
import { Link } from 'react-router';
import { Badge } from '../../components/Badge';
import type { Portal } from '../../types';
import styles from './Manager.module.css';

interface PortalRowProps {
  portal: Portal;
  canEdit: boolean;
  onToggle: (portal: Portal) => void;
}

export const PortalRow = memo(function PortalRow({ portal, canEdit, onToggle }: PortalRowProps) {
  return (
    <li className={styles.row}>
      <div className={styles.details}>
        {portal.enabled ? <Link to={portal.route}>{portal.name}</Link> : <span>{portal.name}</span>}
        <p>{portal.description}</p>
        <p>Owner: {portal.owner}</p>
      </div>
      <Badge status={portal.enabled ? 'ENABLED' : 'DISABLED'} />
      <button
        type="button"
        disabled={!canEdit}
        aria-label={`${portal.enabled ? 'Disable' : 'Enable'} ${portal.name}`}
        onClick={() => onToggle(portal)}
      >
        {portal.enabled ? 'Disable' : 'Enable'}
      </button>
    </li>
  );
});
