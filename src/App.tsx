import { lazy } from 'react';
import { Route, Routes } from 'react-router';
import { Empty } from './components/Feedback';
import { PortalGate } from './shell/PortalGate';
import { PortalsProvider } from './shell/PortalsContext';
import { Shell } from './shell/Shell';

const ManagerPage = lazy(() => import('./portals/manager/ManagerPage'));
const AccountsPage = lazy(() => import('./portals/accounts/AccountsPage'));
const PaymentsPage = lazy(() => import('./portals/payments/PaymentsPage'));

export function App() {
  return (
    <PortalsProvider>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<ManagerPage />} />
          <Route
            path="accounts"
            element={
              <PortalGate id="accounts">
                <AccountsPage />
              </PortalGate>
            }
          />
          <Route
            path="payments"
            element={
              <PortalGate id="payments">
                <PaymentsPage />
              </PortalGate>
            }
          />
          <Route path="*" element={<Empty>There is no page at this address.</Empty>} />
        </Route>
      </Routes>
    </PortalsProvider>
  );
}
