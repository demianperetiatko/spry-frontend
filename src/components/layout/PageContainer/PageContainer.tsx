import classNames from 'classnames';
import React from 'react';
import { useLocation } from 'react-router-dom';
import InsightsPanel from 'components/layout/InsightsPanel/InsightsPanel';

const PageContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { pathname } = useLocation();
  const isHome = pathname === '/home' || pathname === '/';
  const isSettings = pathname.startsWith('/settings');

  if (isHome) {
    // Home renders InsightsPanel inline — PageContainer just provides scrollable shell
    return (
      <div className="flex flex-1 min-h-0 overflow-y-auto">
        <div className={classNames('flex-1', className)}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      <div className={classNames('p-6 overflow-y-auto overflow-x-auto flex-1', className)}>
        {children}
      </div>
      {!isSettings && <InsightsPanel />}
    </div>
  );
};

export default PageContainer;
