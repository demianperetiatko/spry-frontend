import React from 'react';
import { Sidebar } from 'components/navigation';
import { Outlet, useLocation } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import ToastNotifications from 'components/ToastNotifications/ToastNotifications';
import ErrorPage from 'pages/ErrorPage';

import styles from './ProtectedLayout.module.scss';

const ProtectedLayout = (): JSX.Element => {
  const { pathname } = useLocation();

  return (
    <div className={styles.container}>
      <div className={styles.sidebarContent}>
        <Sidebar />
      </div>
      <div className={styles.content}>
        <ErrorBoundary FallbackComponent={ErrorPage} resetKeys={[pathname]}>
          <Outlet />
        </ErrorBoundary>
        <ToastNotifications />
      </div>
    </div>
  );
};

export default ProtectedLayout;
