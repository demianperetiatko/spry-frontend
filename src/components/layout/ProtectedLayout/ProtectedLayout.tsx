import React from 'react';
import { Sidebar } from 'components/navigation';
import { Outlet } from 'react-router-dom';
import ToastNotifications from 'components/ToastNotifications/ToastNotifications';

const ProtectedLayout = (): JSX.Element => {
  return (
    <div className="max-h-screen flex">
      <div className="flex flex-col bg-neutral-15 h-screen border-r border-neutral-30">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col overflow-y-auto h-full max-h-screen min-h-screen relative">
        <Outlet />
        <ToastNotifications />
      </div>
    </div>
  );
};

export default ProtectedLayout;
