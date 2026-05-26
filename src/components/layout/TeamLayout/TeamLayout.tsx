import React from 'react';
import { Outlet } from 'react-router-dom';
import { Tabs } from 'components/navigation';

const TeamLayout = (): JSX.Element => {
  const tabs = [
    { label: 'Overview', linkTo: '/team-view/overview' },
    { label: 'Insights', linkTo: '/team-view/insights' },
  ];
  return (
    <>
      <div className="px-8 pt-4 border-b border-neutral-30">
        <Tabs tabs={tabs} />
      </div>
      <div className="flex-1 p-8">
        <Outlet />
      </div>
    </>
  );
};

export default TeamLayout;
