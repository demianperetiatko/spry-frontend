import React, { useCallback, useMemo, useState } from 'react';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { DataTable } from 'components/DataTable/DataTable';
import { Input, Button } from 'components/forms';
import styles from './TeamsPage.module.scss';
import { TeamListItem } from 'globals/types/Team';
import { NoContentPanel } from 'components/features';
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
import { useContent } from 'globals/hooks/useContent';
import { getTeamsColumns } from './TeamsTableColumns';

import { useTableSort } from 'components/DataTable/useTableSort';
export default function TeamsPage() {
  const { getContent } = useContent();

  const { sortConfig, handleSortChange } = useTableSort<TeamListItem>(
    'name',
    'asc',
  );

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
      toast.success(getContent('settings.teams.toast.created'));
    } catch (error) {
      toast.error(getContent('settings.teams.toast.errorCreate'));
    }
  };

  const { modal: createTeamDialog, invoke: showCreateTeamDialog } =
    useCreateTeamDialog(saveTeam);
  const { modal: editTeamDialog, invoke: showEditTeamDialog } =
    useEditTeamDialog();
  const { modal: confirmDeleteDialog, invoke: showConfirmDeleteDialog } =
    useConfirmDialog({
      title: getContent('settings.teams.deleteDialog.title'),
      content: getContent('settings.teams.deleteDialog.content'),
    });
  const { data: teamsList, isLoading: isTeamListLoading } = teamsListQuery;
  const [searchQuery, setSearchQuery] = useState('');

  const handleCreateTeam = async () => {
    await showCreateTeamDialog();
  };

  const handleDelete = useCallback(
    async (id: number) => {
      const result = await showConfirmDeleteDialog();
      if (result) {
        deleteTeam
          .mutateAsync(id)
          .then(() => {
            toast.success(getContent('settings.teams.toast.deleted'));
          })
          .catch(() => {
            toast.error(getContent('settings.teams.toast.errorDelete'));
          });
      }
    },
    [showConfirmDeleteDialog, deleteTeam, getContent],
  );

  const handleEditTeam = useCallback(
    async (id: number) => {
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
            toast.success(getContent('settings.teams.toast.updated'));
          })
          .catch(() => {
            toast.error(getContent('settings.teams.toast.errorUpdate'));
          });
      }
    },
    [
      teamsList,
      profile?.id,
      hasPermission,
      organization?.role,
      showEditTeamDialog,
      editTeam,
      getContent,
    ],
  );

  const filteredTeams = useMemo(() => {
    if (!searchQuery) {
      return teamsList;
    }

    return teamsList.filter((team) => {
      return team.name.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [teamsList, searchQuery]);

  const columns = useMemo(
    () =>
      getTeamsColumns({
        teamsLength: filteredTeams.length,
        profile,
        hasDeletePermission: hasPermission(PERMISSIONS.TEAMS_DELETE),
        onEdit: handleEditTeam,
        onDelete: handleDelete,
        getContent,
      }),
    [
      filteredTeams.length,
      profile,
      hasPermission,
      handleEditTeam,
      handleDelete,
      getContent,
    ],
  );

  return (
    <>
      <PageHeader title={getContent('settings.teams.title')} />
      <PageContainer>
        {teamsList.length || isTeamListLoading ? (
          <>
            <div className={styles.teamActions}>
              <div>
                <Input
                  placeholder={getContent('settings.teams.searchPlaceholder')}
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
                  {getContent('settings.teams.createBtn')}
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
            title={getContent('settings.teams.noTeams.title')}
            subtitle={getContent('settings.teams.noTeams.subtitle')}
            buttonTitle={getContent('settings.teams.createBtn')}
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
