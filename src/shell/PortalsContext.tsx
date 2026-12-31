import { createContext, useContext, type ReactNode } from 'react';
import { fetchPortals } from '../api/registry';
import { useApi } from '../lib/useApi';

function usePortalList() {
  return useApi(fetchPortals, []);
}

const PortalsContext = createContext<ReturnType<typeof usePortalList> | null>(null);

/** Loads the portal list once, for the sidebar, the manager page and the portal gate. */
export function PortalsProvider({ children }: { children: ReactNode }) {
  return <PortalsContext value={usePortalList()}>{children}</PortalsContext>;
}

export function usePortals() {
  const portals = useContext(PortalsContext);
  if (!portals) {
    throw new Error('usePortals must be used inside PortalsProvider');
  }
  return portals;
}
