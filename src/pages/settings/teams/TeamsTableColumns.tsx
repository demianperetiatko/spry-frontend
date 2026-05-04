import React from 'react';
import { Column } from 'components/DataTable/DataTable';
import { RowActions } from 'components/DataTable/RowActions';
import { TeamListItem } from 'globals/types/Team';
import { UserChip } from 'components/features';
import { Profile } from 'globals/services/profileService';
import styles from './TeamsPage.module.scss';

type TeamsTableColumnsProps = {
  teamsLength: number;
  profile?: Profile;
  hasDeletePermission: boolean;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  getContent: (key: string) => string;
};

export const getTeamsColumns = ({
  teamsLength,
  profile,
  hasDeletePermission,
  onEdit,
  onDelete,
  getContent,
}: TeamsTableColumnsProps): Column<TeamListItem>[] => {
  const getRowActions = (team: TeamListItem) => {
    const actions: Array<{
      label: string;
      handler: (team: TeamListItem) => void;
    }> = [];

    // Always show See details action
    actions.push({
      label: getContent('common.global.actions.seeDetails'),
      handler: (team: TeamListItem) => {
        onEdit(team.id);
      },
    });

    if (hasDeletePermission) {
      actions.push({
        label: getContent('common.global.actions.delete'),
        handler: (team: TeamListItem) => {
          onDelete(team.id);
        },
      });
    }

    return actions;
  };

  return [
    {
      key: 'name',
      header: `${getContent('settings.teams.columns.name')} (${teamsLength})`,
      align: 'left',
      sortable: true,
      render: (value) => <span className={styles.truncateText}>{value}</span>,
    },
    {
      key: 'members_count',
      header: getContent('settings.teams.columns.members'),
      align: 'center',
      sortable: true,
    },
    {
      key: 'manager_email',
      header: getContent('settings.teams.columns.manager'),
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
              (profile?.id === team.manager_id
                ? getContent('common.global.you')
                : '')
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
};
