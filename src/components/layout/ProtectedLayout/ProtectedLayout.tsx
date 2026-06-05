import React from 'react';
import { Sidebar } from 'components/navigation';
import { Outlet, useLocation } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import ToastNotifications from 'components/ToastNotifications/ToastNotifications';
import ErrorPage from 'pages/ErrorPage';

const ProtectedLayout = (): JSX.Element => {
  const { pathname } = useLocation();

  return (
    <div className="max-h-screen flex">
      <div className="flex flex-col bg-neutral-15 h-screen border-r border-neutral-30">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col overflow-y-auto h-full max-h-screen min-h-screen relative">
        <ErrorBoundary FallbackComponent={ErrorPage} resetKeys={[pathname]}>
          <Outlet />
        </ErrorBoundary>
        <ToastNotifications />
      </div>
    </div>
  );
};

export default ProtectedLayout;
