import { useCallback, useState } from 'react';
import { updatePortal } from '../../api/registry';
import { Empty, ErrorMessage, Loading } from '../../components/Feedback';
import { useRole } from '../../shell/RoleContext';
import { usePortals } from '../../shell/PortalsContext';
import type { Portal } from '../../types';
import styles from './Manager.module.css';
import { PortalRow } from './PortalRow';

type StatusFilter = 'all' | 'enabled' | 'disabled';

function matches(portal: Portal, search: string, status: StatusFilter) {
  const text = search.trim().toLowerCase();
  const matchesText =
    portal.name.toLowerCase().includes(text) || portal.owner.toLowerCase().includes(text);
  const matchesStatus = status === 'all' || portal.enabled === (status === 'enabled');
  return matchesText && matchesStatus;
}

export default function ManagerPage() {
  const { role } = useRole();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [updateError, setUpdateError] = useState<Error | null>(null);
  const { data: portals, error, reload } = usePortals();

  const handleToggle = useCallback(
    async (portal: Portal) => {
      setUpdateError(null);
      try {
        await updatePortal({ id: portal.id, enabled: !portal.enabled, role });
        await reload();
      } catch (failure) {
        setUpdateError(failure as Error);
      }
    },
    [reload],
  );

  if (error) return <ErrorMessage error={error} onRetry={reload} />;
  if (!portals) return <Loading label="Loading portals…" />;

  const visible = portals.filter((portal) => matches(portal, search, status));

  return (
    <>
      <h1>Portal Manager</h1>
      <p className="intro">Find a portal, see whether it is on, and turn it on or off.</p>

      <div className={styles.filters}>
        <input
          type="search"
          aria-label="Search portals"
          placeholder="Search by name or owner"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setStatus(event.target.value as StatusFilter)}
        >
          <option value="all">All statuses</option>
          <option value="enabled">Enabled</option>
          <option value="disabled">Disabled</option>
        </select>
      </div>

      {role !== 'admin' && <p className={styles.note}>Only an admin can turn portals on or off.</p>}
      {updateError && <ErrorMessage error={updateError} />}

      {visible.length === 0 ? (
        <Empty>No portals match your search.</Empty>
      ) : (
        <ul className={styles.list}>
          {visible.map((portal) => (
            <PortalRow
              key={portal.id}
              portal={portal}
              canEdit={role === 'admin'}
              onToggle={handleToggle}
            />
          ))}
        </ul>
      )}
    </>
  );
}
