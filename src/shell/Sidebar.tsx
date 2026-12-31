import { NavLink } from 'react-router';
import styles from './Shell.module.css';
import { usePortals } from './PortalsContext';

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export function Sidebar() {
  const { data: portals } = usePortals();

  return (
    <nav className={styles.sidebar} aria-label="Portals">
      <NavLink to="/" end className={linkClass}>
        Portal Manager
      </NavLink>
      {portals
        ?.filter((portal) => portal.enabled)
        .map((portal) => (
          <NavLink key={portal.id} to={portal.route} className={linkClass}>
            {portal.name}
          </NavLink>
        ))}
    </nav>
  );
}
