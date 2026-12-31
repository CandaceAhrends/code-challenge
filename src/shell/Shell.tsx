import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { Loading } from '../components/Feedback';
import type { Role } from '../types';
import { useRole } from './RoleContext';
import styles from './Shell.module.css';
import { Sidebar } from './Sidebar';

export function Shell() {
  const { role, setRole } = useRole();

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <span className={styles.brand}>Meridian Bank portals</span>
        <label className={styles.role}>
          Demo role
          <select value={role} onChange={(event) => setRole(event.target.value as Role)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </label>
      </header>
      <Sidebar />
      <main className={styles.main}>
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
