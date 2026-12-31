import data from '../data/portals.json';
import type { Portal, Role } from '../types';
import { respond } from './respond';

let portals: Portal[] = data;

export function fetchPortals() {
  return respond(() => portals);
}

export interface PortalUpdate {
  id: string;
  enabled: boolean;
  role: Role;
}

export function updatePortal({ id, enabled, role }: PortalUpdate) {
  return respond(() => {
    if (role !== 'admin') throw new Error('Only an admin can do this');
    portals = portals.map((portal) => (portal.id === id ? { ...portal, enabled } : portal));
  });
}
