import React from 'react';
import { Sidebar } from 'components/navigation';
import { Outlet, useLocation } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import ToastNotifications from 'components/ToastNotifications/ToastNotifications';
import ErrorPage from 'pages/ErrorPage';
import { InsightsProvider } from 'globals/context/InsightsContext';

const ProtectedLayout = (): JSX.Element => {
  const { pathname } = useLocation();

  return (
    <InsightsProvider>
      <div className="max-h-screen flex">
        <div className="flex flex-col bg-neutral-15 h-screen border-r border-neutral-30">
          <Sidebar />
        </div>
        <div className="flex-1 flex overflow-hidden max-h-screen min-h-screen">
          <div className="flex-1 flex flex-col overflow-hidden">
            <ErrorBoundary FallbackComponent={ErrorPage} resetKeys={[pathname]}>
              <Outlet />
            </ErrorBoundary>
            <ToastNotifications />
          </div>
        </div>
      </div>
    </InsightsProvider>
  );
};

export default ProtectedLayout;
