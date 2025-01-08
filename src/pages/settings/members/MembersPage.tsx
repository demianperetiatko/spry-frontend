import React from 'react';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { mockMembers } from './mockMembers';
import UserChip from 'components/UserChip/UserChip';
import Pill from 'components/Pill/Pill';

export default function MembersPage() {
  const statusMapping = {
    Active: 'success',
    'Invite pending': 'info',
  };

  type User = {
    name?: string;
    email: string;
    pic?: string;
  };

  interface Member {
    user: User;
    department: string;
    team: string;
    wage: number;
    status: string;
  }

  const columns: Column<Member>[] = [
    {
      key: 'user',
      header: `Members (${mockMembers.length})`,
      align: 'left',
      render: (user: User) => (
        <UserChip userName={user.name} userPic={user.pic} email={user.email} />
      ),
    },
    {
      key: 'department',
      header: 'Department',
      align: 'left',
      sortable: true,
    },
    {
      key: 'team',
      header: 'Team',
      align: 'left',
    },
    {
      key: 'wage',
      header: 'Wage',
      align: 'center',
      sortable: true,
      render: (value) => `$${value}`,
    },
    {
      key: 'status',
      header: 'Status',
      align: 'left',
      render: (value: string) => (
        <Pill label={value} color={statusMapping[value]} />
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Members" />
      <PageContainer>
        <h2>Page here</h2>
        <DataTable
          data={mockMembers}
          columns={columns}
          onRowAction={(action, item) => {
            if (action === 'edit') {
              // Handle edit
            } else if (action === 'delete') {
              // Handle delete
            }
          }}
        />
      </PageContainer>
    </>
  );
}
