import type { ReactNode } from 'react';
import { Empty, ErrorMessage, Loading } from '../components/Feedback';
import { usePortals } from './PortalsContext';

/** Shows a portal's pages only while that portal is enabled. */
export function PortalGate({ id, children }: { id: string; children: ReactNode }) {
  const { data: portals, error, reload } = usePortals();

  if (error) return <ErrorMessage error={error} onRetry={reload} />;
  if (!portals) return <Loading />;

  const portal = portals.find((candidate) => candidate.id === id);
  if (!portal?.enabled) {
    return <Empty>This portal is disabled. An admin can enable it in Portal Manager.</Empty>;
  }
  return children;
}
