import React from 'react';
import { Column } from 'components/DataTable/DataTable';
import { RowActions } from 'components/DataTable/RowActions';
import { Member, MemberTeam } from 'globals/types/Member';
import { UserChip } from 'components/features';
import { Tooltip } from 'components';
import Pill from 'components/Pill/Pill';
import { RiInformationLine } from '@remixicon/react';
import MemberTeams from './MemberTeams';
import { getCostLabel } from 'globals/utils/getCostLabel';
import { formatCurrency } from 'globals/utils/formatCurrency';
import { Profile } from 'globals/services/profileService';
import { CostSettings } from 'globals/services/organizationService';
import { AMPLITUDE_EVENTS } from 'globals/constants/amplitudeEvents';
import { logEventObject } from 'globals/utils/amplitude';
import styles from './MembersPage.module.scss';

type MembersTableColumnsProps = {
  membersCount?: number;
  profile?: Profile;
  costSettingsData?: CostSettings;
  shouldShowCost: boolean;
  hasDeletePermission: boolean;
  onEdit: (member: Member) => void;
  onDelete: (id: number) => void;
  onResendInvite: (id: number) => void;
  getContent: (key: string) => string;
};

const statusMapping: Record<string, string> = {
  active: 'success',
  pending: 'info',
};

export const getMembersColumns = ({
  membersCount,
  profile,
  costSettingsData,
  shouldShowCost,
  hasDeletePermission,
  onEdit,
  onDelete,
  onResendInvite,
  getContent,
}: MembersTableColumnsProps): Column<Member>[] => {
  const getRole = (value: string) => {
    if (!value || value.length === 0) {
      return '-';
    }

    const roleMap: Record<string, string> = {
      admin: getContent('settings.members.roles.admin'),
      manager: getContent('settings.members.roles.manager'),
      member: getContent('settings.members.roles.member'),
    };

    return roleMap[value] || value;
  };

  const getCostValue = (value: string | null) => {
    if (!costSettingsData?.cost_is_active) {
      return '-';
    }

    if (value === null) {
      return '-';
    }
    return formatCurrency(parseFloat(value), costSettingsData?.currency_code);
  };

  const costHeader = !costSettingsData?.cost_is_active ? (
    <div className={styles.costTooltip}>
      {getContent('settings.members.columns.cost')}
      <Tooltip
        overlay={getContent('settings.members.costTooltip')}
        placement="top"
        rootClassName={styles.costTooltipRoot}
      >
        <div className={styles.costTooltipIcon}>
          <RiInformationLine />
        </div>
      </Tooltip>
    </div>
  ) : (
    getCostLabel(costSettingsData)
  );

  const getRowActions = (item: Member) => {
    const actions: Array<{
      label: string;
      handler: (item: Member) => void;
    }> = [];

    if (item.status === 'pending') {
      actions.push({
        label: getContent('common.global.actions.resendInvite'),
        handler: (item: Member) => {
          logEventObject(
            AMPLITUDE_EVENTS.SETTINGS_MEMBERS_DETAILS_RESEND_INVITE,
          );
          onResendInvite(item.id);
        },
      });
    }

    actions.push({
      label: getContent('common.global.actions.seeDetails'),
      handler: (item: Member) => {
        logEventObject(AMPLITUDE_EVENTS.SETTINGS_MEMBERS_DETAILS_SEE_DETAILS);
        onEdit(item);
      },
    });

    if (hasDeletePermission) {
      actions.push({
        label: getContent('common.global.actions.delete'),
        handler: (item: Member) => {
          logEventObject(AMPLITUDE_EVENTS.SETTINGS_MEMBERS_DETAILS_DELETE);
          onDelete(item.id);
        },
      });
    }

    return actions;
  };

  return [
    {
      key: 'email',
      header: `${getContent('settings.members.columns.email')} (${membersCount || 0})`,
      align: 'left',
      sortable: true,
      render: (_, user: Member) => {
        return (
          <UserChip
            userName={
              (user.name ?? '') + (profile?.id === user.id ? ' (You)' : '')
            }
            userPic={user.photo_url}
            email={user.email}
          />
        );
      },
    },
    {
      key: 'role',
      header: getContent('settings.members.columns.role'),
      align: 'left',
      sortable: true,
      render: (role: string) => getRole(role),
    },
    {
      key: 'teams',
      header: getContent('settings.members.columns.teams'),
      align: 'left',
      sortable: true,
      width: '280px',
      render: (teams: MemberTeam[]) => <MemberTeams teams={teams} />,
    },
    {
      key: 'cost',
      header: costHeader,
      align: 'right',
      sortable: true,
      render: (value: string | null) => getCostValue(value),
      hidden: !shouldShowCost,
    },
    {
      key: 'status',
      width: '128px',
      header: getContent('settings.members.columns.status'),
      align: 'left',
      sortable: true,
      render: (value: string) => (
        <Pill
          label={value}
          color={statusMapping[value] as any}
          className={styles.statusPill}
        />
      ),
    },
    {
      key: 'actions',
      header: '',
      width: '100px',
      align: 'right',
      render: (_, item) => {
        const actions = getRowActions(item);
        return actions.length > 0 ? (
          <RowActions item={item} actions={actions} />
        ) : null;
      },
    },
  ];
};
