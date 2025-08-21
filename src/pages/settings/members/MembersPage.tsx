import React, { useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { Column, DataTable } from 'components/DataTable/DataTable';
import { RowActions } from 'components/DataTable/RowActions';
import { UserChip } from 'components/features';
import Pill from 'components/Pill/Pill';
import { useMembers } from 'globals/hooks/useMembers';
import { Member, MemberTeam } from 'globals/types/Member';
import { Input, Button } from 'components/forms';
import styles from './MembersPage.module.scss';
import { useInviteMembersDialog } from './dialogs/InviteMembersDialog';
import { Tooltip, useConfirmDialog } from 'components';
import { useOrganization, useProfile, usePermissions } from 'globals/hooks';
import { PERMISSIONS } from 'globals/constants/permissions';
import { RiInformationLine } from '@remixicon/react';
import { PROFILE_TYPES, PROFILE_TYPES_MAP } from 'globals/constants/profile';
import MemberTeams from './MemberTeams';
import { useEditMemberDialog } from './dialogs/EditMemberDialog';
import { getCostLabel } from 'globals/utils/getCostLabel';
import { optionsToMemberTeams } from './utils';

import { formatCurrency } from 'globals/utils/formatCurrency.tsx';

const statusMapping = {
  active: 'success',
  pending: 'info',
};

export default function MembersPage() {
  const {
    membersList,
    deleteMember,
    inviteMembers,
    resendInvitation,
    editMember,
  } = useMembers();
  const { data: members } = membersList;

  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;

  const { profile } = useProfile();

  const [searchQuery, setSearchQuery] = useState('');
  const { modal: inviteMembersDialog, invoke: openInviteMembersDialog } =
    useInviteMembersDialog();
  const { modal: confirmDeleteDialog, invoke: openConfirmDeleteDialog } =
    useConfirmDialog({
      title: 'Delete Member',
      content: 'Are you sure you want to delete this member?',
    });
  const { modal: editMemberDialog, invoke: openEditMemberDialog } =
    useEditMemberDialog();

  const handleDelete = async (id: number) => {
    const isConfirmed = await openConfirmDeleteDialog();
    if (isConfirmed) {
      deleteMember
        .mutateAsync(id)
        .then(() => {
          toast.success('Member deleted successfully');
        })
        .catch((error) => {
          toast.error(error.message);
        });
    }
  };

  const handleSendInvitations = async () => {
    const emails = await openInviteMembersDialog();
    if (emails) {
      toast.success('Invitations sent successfully');
    }
  };

  const handleResendInvitation = (id: number) => {
    resendInvitation
      .mutateAsync(id)
      .then(() => {
        toast.success('Invitation resent successfully');
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const handleEdit = async (member: Member) => {
    const hasGlobalEditPermission = hasPermission(PERMISSIONS.MEMBERS_EDIT);

    const currentUserTeams = profile?.id
      ? members
          .find((m) => m.id === profile.id)
          ?.teams?.filter((t) => t.is_manager) || []
      : [];
    const memberTeamIds = member.teams?.map((t) => t.team_id) || [];
    const isManagerOfMemberTeam = currentUserTeams.some((userTeam) =>
      memberTeamIds.includes(userTeam.team_id),
    );

    let canEdit = false;
    if (profile?.type === PROFILE_TYPES.manager) {
      canEdit = isManagerOfMemberTeam;
    } else {
      canEdit = hasGlobalEditPermission || isManagerOfMemberTeam;
    }
    const values = await openEditMemberDialog({
      member,
      readOnly: !canEdit,
    });

    if (values && canEdit) {
      const editValues = {
        cost: +values.cost,
        teams: optionsToMemberTeams(values.teams),
        id: member.id,
      };
      editMember
        .mutateAsync(editValues)
        .then(() => {
          toast.success('Member updated successfully');
        })
        .catch((error) => {
          toast.error(error.message);
        });
    }
  };

  const getRowActions = (item: Member) => {
    const actions: Array<{
      label: string;
      handler: (item: Member) => void;
    }> = [];

    if (item.status === 'pending') {
      actions.push({
        label: 'Resend invite',
        handler: (item: Member) => {
          handleResendInvitation(item.id);
        },
      });
    }

    actions.push({
      label: 'See details',
      handler: (item: Member) => {
        handleEdit(item);
      },
    });

    if (hasPermission(PERMISSIONS.MEMBERS_DELETE)) {
      actions.push({
        label: 'Delete',
        handler: (item: Member) => {
          handleDelete(item.id);
        },
      });
    }

    return actions;
  };

  const filteredMembers = useMemo(() => {
    if (!searchQuery) {
      return members;
    }

    return members.filter((member) => {
      return (
        (member.name &&
          member.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        member.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [members, searchQuery]);

  const isTableLoading = [
    membersList,
    deleteMember,
    inviteMembers,
    resendInvitation,
    costSettings,
    editMember,
  ].some((q) => {
    if ('isRefetching' in q) {
      return q.isRefetching || q.isPending;
    }
    return q.isPending;
  });

  const costHeader = useMemo(() => {
    if (!costSettingsData?.cost_is_active) {
      return (
        <div className={styles.costTooltip}>
          Cost (Disabled)
          <Tooltip
            overlay="You can activate this feature it in Meetings costs settings"
            placement="top"
            rootClassName={styles.costTooltipRoot}
          >
            <div className={styles.costTooltipIcon}>
              <RiInformationLine />
            </div>
          </Tooltip>
        </div>
      );
    }

    return getCostLabel(costSettingsData);
  }, [costSettingsData]);

  const getCostValue = (value: string | null) => {
    if (!costSettingsData?.cost_is_active) {
      return '-';
    }

    if (value === null) {
      return '-';
    }
    return formatCurrency(parseFloat(value), costSettingsData?.currency);
  };
  const getRole = (value: string[]) => {
    if (!value || value.length === 0) {
      return '-';
    }

    const roleMap: Record<string, string> = {
      admin: 'Admin',
      manager: 'Team manager',
    };

    return value
      .map((role) => roleMap[role] || role) // можна додати дефолт
      .join(', ');
  };

  const { hasPermission } = usePermissions();

  const getRole = (value: string[]) => {
    if (!value || value.length === 0) {
      return '-';
    }

    const roleMap: Record<string, string> = {
      admin: 'Admin',
      manager: 'Team manager',
    };

    return value
      .map((role) => roleMap[role] || role) // можна додати дефолт
      .join(', ');
  };

  const shouldShowCost = useMemo(() => {
    if (!profile) return false;

    if (!hasPermission(PERMISSIONS.FINANCE_VIEW)) return false;

    const allowedProfileTypes = PROFILE_TYPES_MAP[profile.type];

    return (
      costSettingsData?.cost_is_active &&
      costSettingsData?.cost_visibility &&
      allowedProfileTypes.includes(costSettingsData.cost_visibility)
    );
  }, [profile, costSettingsData, hasPermission]);

  const columns: Column<Member>[] = [
    {
      key: 'email',
      header: `Members (${filteredMembers.length})`,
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
      key: 'role',
      header: 'Role',
      align: 'left',
      render: (role: string[]) => getRole(role),
    },
    {
      key: 'teams',
      header: 'Team',
      align: 'left',
      render: (teams: MemberTeam[]) => <MemberTeams teams={teams} />,
    },
    {
      key: 'role',
      header: 'Role',
      align: 'left',
      render: (role: string[]) => getRole(role),
    },
    {
      key: 'cost',
      header: costHeader,
      align: 'center',
      render: (value: string | null) => getCostValue(value),
      hidden: !shouldShowCost,
    },
    {
      key: 'status',
      width: '128px',
      header: 'Status',
      align: 'left',
      render: (value: string) => (
        <Pill
          label={value}
          color={statusMapping[value]}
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

  return (
    <>
      <PageHeader title="Members" />
      <PageContainer>
        <div className={styles.membersActions}>
          <div>
            <Input
              placeholder="Search by name or email"
              type="text"
              size="medium"
              containerClassName={styles.membersSearch}
              icon="RiSearchLine"
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
            />
          </div>
          {hasPermission(PERMISSIONS.MEMBERS_CREATE) && (
            <Button variant="primary" onClick={handleSendInvitations}>
              Invite members
            </Button>
          )}
        </div>
        <DataTable
          data={filteredMembers}
          columns={columns}
          isLoading={isTableLoading}
          onRowClick={handleEdit}
        />
        {inviteMembersDialog}
        {confirmDeleteDialog}
        {editMemberDialog}
      </PageContainer>
    </>
  );
}
