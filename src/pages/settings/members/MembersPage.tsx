import React from 'react';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { Column, DataTable } from 'components/DataTable/DataTable';
import UserChip from 'components/UserChip/UserChip';
import Pill from 'components/Pill/Pill';
import { RowActions } from 'components/DataTable/RowActions';
import { useMembers } from 'globals/hooks/useMembers';
import { Member } from 'globals/types/Member';

export default function MembersPage() {
  const { membersList } = useMembers();
  const { data: members } = membersList.data;

  console.log(membersList.data, members);

  const statusMapping = {
    active: 'success',
    pending: 'info',
  };

  const columns: Column<Member>[] = [
    {
      key: 'email',
      header: `Members (${members?.length})`,
      align: 'left',
      render: (_, user: Member) => (
        <UserChip
          userName={user.name}
          userPic={user.photo_url}
          email={user.email}
        />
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
      key: 'rate',
      header: 'Wage',
      align: 'center',
      sortable: true,
      // render: (value) => `$${value}`,
    },
    {
      key: 'status',
      header: 'Status',
      align: 'left',
      render: (value: string) => (
        <Pill label={value} color={statusMapping[value]} />
      ),
    },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (_, item) => (
        <RowActions
          item={item}
          actions={[
            {
              label: 'Edit',
              handler: (item) => {
                console.log(item, 'edit');
              },
            },
            {
              label: 'Delete',
              handler: (item) => {
                console.log(item, 'delete');
              },
            },
          ]}
        />
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Members" />
      <PageContainer>
        <DataTable data={members} columns={columns} />
      </PageContainer>
    </>
  );
}
