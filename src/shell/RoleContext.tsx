import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Role } from '../types';

interface RoleState {
  role: Role;
  setRole: (role: Role) => void;
}

const RoleContext = createContext<RoleState | null>(null);

/** Demo only: the role is picked in the header instead of coming from a login. */
export function RoleProvider({
  initialRole = 'viewer',
  children,
}: {
  initialRole?: Role;
  children: ReactNode;
}) {
  const [role, setRole] = useState<Role>(initialRole);
  return <RoleContext value={{ role, setRole }}>{children}</RoleContext>;
}

export function useRole(): RoleState {
  const state = useContext(RoleContext);
  if (!state) {
    throw new Error('useRole must be used inside RoleProvider');
  }
  return state;
}
