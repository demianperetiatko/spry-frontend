import React, { useMemo, useState } from 'react';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { RowActions } from 'components/DataTable/RowActions';
import { Input, Button } from 'components/forms';
import styles from './TeamsPage.module.scss';
import { TeamListItem } from 'globals/types/Team';
import { NoContentPanel, UserChip } from 'components/features';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { useCreateTeamDialog } from './dialogs/CreateTeamDialog';
import { toast } from 'react-toastify';
import { useEditTeamDialog } from './dialogs/EditTeamDialog';
import { useConfirmDialog } from 'components/index';
import { useProfile } from 'globals/hooks';
import { PROFILE_TYPES } from 'globals/constants/profile';

export default function TeamsPage() {
  const { createTeam, editTeam, teamsListQuery, deleteTeam } = useTeamsList();
  const { profile } = useProfile();
  const isOwner = profile?.type === PROFILE_TYPES.owner;

  const { modal: createTeamDialog, invoke: showCreateTeamDialog } =
    useCreateTeamDialog();
  const { modal: editTeamDialog, invoke: showEditTeamDialog } =
    useEditTeamDialog();
  const { modal: confirmDeleteDialog, invoke: showConfirmDeleteDialog } =
    useConfirmDialog({
      title: 'Delete team',
      content: 'Are you sure you want to delete this team?',
    });
  const { data: teamsList } = teamsListQuery;
  const [searchQuery, setSearchQuery] = useState('');

  const handleDelete = async (id: number) => {
    const result = await showConfirmDeleteDialog();
    if (result) {
      deleteTeam
        .mutateAsync(id)
        .then(() => {
          toast.success('Team deleted successfully');
        })
        .catch(() => {
          toast.error('Failed to delete team');
        });
    }
  };

  const handleCreateTeam = async () => {
    const result = await showCreateTeamDialog();
    if (result) {
      createTeam
        .mutateAsync(result)
        .then(() => {
          toast.success('Team created successfully');
        })
        .catch(() => {
          toast.error('Failed to create team');
        });
    }
  };

  const handleEditTeam = async (id: number) => {
    const result = await showEditTeamDialog({ teamId: id });
    if (result) {
      editTeam
        .mutateAsync({ team_id: id, ...result })
        .then(() => {
          toast.success('Team updated successfully');
        })
        .catch(() => {
          toast.error('Failed to update team');
        });
    }
  };

  const rowActions = [
    {
      label: 'Edit',
      handler: (team) => {
        handleEditTeam(team.id);
      },
    },
    {
      label: 'Delete',
      handler: (team) => {
        handleDelete(team.id);
      },
    },
  ];

  const filteredTeams = useMemo(() => {
    if (!searchQuery) {
      return teamsList;
    }

    return teamsList.filter((team) => {
      return team.name.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [teamsList, searchQuery]);

  const columns: Column<TeamListItem>[] = [
    {
      key: 'name',
      header: `Teams (${filteredTeams.length})`,
      align: 'left',
    },
    {
      key: 'members_count',
      header: 'Members',
      align: 'center',
    },
    {
      key: 'manager_id',
      header: 'Manager',
      align: 'left',
      render: (_, team) => (
        <UserChip
          userName={team.manager_name}
          userPic={team.manager_photo}
          email={team.manager_email}
        />
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '100px',
      align: 'right',
      render: (_, team) => {
        return isOwner ? <RowActions item={team} actions={rowActions} /> : null;
      },
    },
  ];

  return (
    <>
      <PageHeader title="Teams" />
      <PageContainer>
        {teamsList.length ? (
          <>
            <div className={styles.teamActions}>
              <div>
                <Input
                  placeholder="Search by name or email"
                  type="text"
                  size="medium"
                  containerClassName={styles.searchInput}
                  icon="RiSearchLine"
                  onChange={(e) => setSearchQuery(e.target.value)}
                  value={searchQuery}
                />
              </div>
              {isOwner && (
                <Button
                  icon="RiAddFill"
                  variant="primary"
                  onClick={handleCreateTeam}
                >
                  Create team
                </Button>
              )}
            </div>
            <DataTable data={filteredTeams} columns={columns} />
          </>
        ) : (
          <NoContentPanel
            title={"You don't have any Teams created"}
            subtitle={'Create a new team to get started'}
            buttonTitle="Create team"
            action={handleCreateTeam}
          />
        )}
      </PageContainer>
      {createTeamDialog}
      {editTeamDialog}
      {confirmDeleteDialog}
    </>
  );
}
