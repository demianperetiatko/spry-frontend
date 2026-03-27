import React, { useMemo, useState } from 'react';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { Column, DataTable, KeyPath } from 'components/DataTable/DataTable';
import { RowActions } from 'components/DataTable/RowActions';
import { Input, Button } from 'components/forms';
import styles from './TeamsPage.module.scss';
import { TeamListItem } from 'globals/types/Team';
import { NoContentPanel, UserChip } from 'components/features';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { CreateTeamValues } from 'globals/services/teamsService';
import { useCreateTeamDialog } from './dialogs/CreateTeamDialog';
import { toast } from 'react-toastify';
import { useEditTeamDialog } from './dialogs/EditTeamDialog';
import { useConfirmDialog } from 'components';
import { useProfile, usePermissions } from 'globals/hooks';
import { PERMISSIONS } from 'globals/constants/permissions';
import { PROFILE_TYPES } from 'globals/constants/profile';
import { logEvent } from 'globals/utils/amplitude';
import { AMPLITUDE_EVENT_NAMES } from 'globals/constants/amplitudeEvents';
import { useUserOrganizations } from 'globals/hooks/useUserOrganizations';
import { SortDirection } from 'components/DataTable/useSortedData';

export default function TeamsPage() {
  // TODO move to sort hook
  const [sortConfig, setSortConfig] = useState<{
    key: KeyPath<TeamListItem>;
    direction: Exclude<SortDirection, null>;
  }>({
    key: 'name',
    direction: 'asc',
  });

  // TODO move to sort hook
  const handleSortChange = (
    key: KeyPath<TeamListItem>,
    direction: SortDirection,
  ) => {
    setSortConfig((current) => {
      // If clicking on a different column, start with ascending sort
      if (current.key !== key) {
        return { key, direction: 'asc' };
      }

      const nextDirection = current.direction === 'asc' ? 'desc' : 'asc';

      return {
        key,
        direction: nextDirection,
      };
    });
  };

  const { createTeam, editTeam, teamsListQuery, deleteTeam } = useTeamsList({
    sort_by: sortConfig.key as never,
    sort_order: sortConfig.direction,
  });
  const { profile } = useProfile();

  const { data: organizations = [] } = useUserOrganizations();
  const organization = organizations[0] || undefined;

  const { hasPermission } = usePermissions();

  const saveTeam = async (values: CreateTeamValues) => {
    try {
      await createTeam.mutateAsync(values);
      logEvent(AMPLITUDE_EVENT_NAMES.SETTINGS_TEAM_NEW_TEAM_CREATED, {
        'Users Number': values?.team_members?.length,
      });
      toast.success('Team created successfully');
    } catch (error) {
      toast.error('Failed to create team');
    }
  };

  const { modal: createTeamDialog, invoke: showCreateTeamDialog } =
    useCreateTeamDialog(saveTeam);
  const { modal: editTeamDialog, invoke: showEditTeamDialog } =
    useEditTeamDialog();
  const { modal: confirmDeleteDialog, invoke: showConfirmDeleteDialog } =
    useConfirmDialog({
      title: 'Delete team',
      content: 'Are you sure you want to delete this team?',
    });
  const { data: teamsList, isLoading: isTeamListLoading } = teamsListQuery;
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

  const handleCreateTeam = () => {
    showCreateTeamDialog();
  };

  const handleEditTeam = async (id: number) => {
    const team = teamsList.find((t) => t.id === id);
    const isTeamManager = team ? team.manager_id === profile?.id : false;
    const hasGlobalEditPermission = hasPermission(PERMISSIONS.TEAMS_EDIT);

    let canEdit = false;
    if (organization?.role === PROFILE_TYPES.manager) {
      canEdit = isTeamManager;
    } else {
      canEdit = hasGlobalEditPermission || isTeamManager;
    }

    const result = await showEditTeamDialog({
      teamId: id,
      readOnly: !canEdit,
    });

    if (result && canEdit) {
      editTeam
        .mutateAsync({ team_id: id, ...result })
        .then(() => {
          logEvent(AMPLITUDE_EVENT_NAMES.SETTINGS_TEAM_EDITED);
          toast.success('Team updated successfully');
        })
        .catch(() => {
          toast.error('Failed to update team');
        });
    }
  };

  const getRowActions = (team: TeamListItem) => {
    const actions: Array<{
      label: string;
      handler: (team: TeamListItem) => void;
    }> = [];

    // Always show See details action
    actions.push({
      label: 'See details',
      handler: (team: TeamListItem) => {
        handleEditTeam(team.id);
      },
    });

    if (hasPermission(PERMISSIONS.TEAMS_DELETE)) {
      actions.push({
        label: 'Delete',
        handler: (team: TeamListItem) => {
          handleDelete(team.id);
        },
      });
    }

    return actions;
  };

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
      sortable: true,
      render: (value) => <span className={styles.truncateText}>{value}</span>,
    },
    {
      key: 'members_count',
      header: 'Members',
      align: 'center',
      sortable: true,
    },
    {
      key: 'manager_email',
      header: 'Manager',
      width: '300px',
      align: 'left',
      sortable: true,
      render: (_, team) => {
        if (!team.manager_name && !team.manager_email) {
          return '-';
        }

        return (
          <UserChip
            userName={
              (team.manager_name ?? '') +
              (profile?.id === team.manager_id ? ' (You)' : '')
            }
            userPic={team.manager_photo}
            email={team.manager_email}
          />
        );
      },
    },
    {
      key: 'actions',
      header: '',
      width: '100px',
      align: 'right',
      render: (_, team) => {
        const actions = getRowActions(team);
        return actions.length > 0 ? (
          <RowActions item={team} actions={actions} />
        ) : null;
      },
    },
  ];

  return (
    <>
      <PageHeader title="Teams" />
      <PageContainer>
        {teamsList.length || isTeamListLoading ? (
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
              {hasPermission(PERMISSIONS.TEAMS_CREATE) && (
                <Button
                  icon="RiAddFill"
                  variant="primary"
                  onClick={handleCreateTeam}
                >
                  Create team
                </Button>
              )}
            </div>
            <div className={styles.dataTableContainer}>
              <DataTable
                data={filteredTeams}
                columns={columns}
                isLoading={isTeamListLoading}
                onRowClick={(team) => handleEditTeam(team.id)}
                onSort={handleSortChange}
                defaultSortConfig={sortConfig}
                useLocalSort={false}
              />
            </div>
          </>
        ) : hasPermission(PERMISSIONS.TEAMS_CREATE) ? (
          <NoContentPanel
            title={"You don't have any Teams created"}
            subtitle={'Create a new team to get started'}
            buttonTitle="Create team"
            action={handleCreateTeam}
          />
        ) : null}
      </PageContainer>
      {createTeamDialog}
      {editTeamDialog}
      {confirmDeleteDialog}
    </>
  );
}
