import React, { useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';
import { DataTable } from 'components/DataTable/DataTable';
import { useMembers } from 'globals/hooks/useMembers';
import { Member } from 'globals/types/Member';
import { Button, Input } from 'components/forms';
import styles from './MembersPage.module.scss';
import { useInviteMembersDialog } from './dialogs/InviteMembersDialog';
import { useConfirmDialog } from 'components';
import { useOrganization, usePermissions, useProfile } from 'globals/hooks';
import { useContent } from 'globals/hooks/useContent';
import { PERMISSIONS } from 'globals/constants/permissions';
import { PROFILE_TYPES, PROFILE_TYPES_MAP } from 'globals/constants/profile';
import { useEditMemberDialog } from './dialogs/EditMemberDialog';
import { optionsToMemberTeams } from './utils';

import { Pagination } from 'components/Pagination';
import { useDebounce } from 'globals/hooks/useDebounce';
import { useUserOrganizations } from 'globals/hooks/useUserOrganizations';
import { useTableSort } from 'components/DataTable/useTableSort';
import { getMembersColumns } from './MembersTableColumns';

const PAGE_LIMIT = 20;

export default function MembersPage() {
  const { getContent } = useContent();
  const [searchQuery, setSearchQuery] = useState('');
  const [offset, setOffset] = useState(0);

  const { sortConfig, handleSortChange } = useTableSort<Member>('email', 'asc');

  const { debounceValue: debouncedSearchQuery } = useDebounce(searchQuery, 300);

  const {
    membersList,
    deleteMember,
    inviteMembers,
    resendInvitation,
    editMember,
  } = useMembers(true, offset, PAGE_LIMIT, debouncedSearchQuery, {
    //TODO create correct types for sort_by
    sort_by: sortConfig.key as never,
    sort_order: sortConfig.direction,
  });
  const { data: members, paginatedData: membersListData } = membersList;

  const { costSettings } = useOrganization();
  const { data: costSettingsData } = costSettings;

  const { profile } = useProfile();
  const { data: organizations = [] } = useUserOrganizations();
  const organization = organizations[0] || undefined;

  const { modal: inviteMembersDialog, invoke: openInviteMembersDialog } =
    useInviteMembersDialog();
  const { modal: confirmDeleteDialog, invoke: openConfirmDeleteDialog } =
    useConfirmDialog({
      title: getContent('settings.members.deleteDialog.title'),
      content: getContent('settings.members.deleteDialog.content'),
    });
  const { modal: editMemberDialog, invoke: openEditMemberDialog } =
    useEditMemberDialog();

  const handlePageChange = (newOffset: number) => {
    setOffset(newOffset);
  };

  const handleDelete = async (id: number) => {
    const isConfirmed = await openConfirmDeleteDialog();
    if (isConfirmed) {
      deleteMember
        .mutateAsync(id)
        .then(() => {
          toast.success(getContent('settings.members.toast.deleted'));
        })
        .catch((error) => {
          toast.error(error.message);
        });
    }
  };

  const handleSendInvitations = async () => {
    const emails = await openInviteMembersDialog();
    if (emails) {
      toast.success(getContent('settings.members.toast.invited'));
    }
  };

  const handleResendInvitation = (id: number) => {
    resendInvitation
      .mutateAsync(id)
      .then(() => {
        toast.success(getContent('settings.members.toast.resent'));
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
          toast.success(getContent('settings.members.toast.updated'));
        })
        .catch((error) => {
          toast.error(error.message);
        });
    }
  };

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

  const { hasPermission } = usePermissions();

  const shouldShowCost = useMemo(() => {
    if (!organization) return false;

    if (!hasPermission(PERMISSIONS.FINANCE_VIEW)) return false;

    const allowedProfileTypes = PROFILE_TYPES_MAP[organization.role];

    return (
      costSettingsData?.cost_is_active &&
      costSettingsData?.cost_visibility &&
      allowedProfileTypes.includes(costSettingsData.cost_visibility)
    );
  }, [organization, costSettingsData, hasPermission]);

  const columns = useMemo(
    () =>
      getMembersColumns({
        membersCount: membersListData?.count,
        profile,
        costSettingsData,
        shouldShowCost,
        hasDeletePermission: hasPermission(PERMISSIONS.MEMBERS_DELETE),
        onEdit: handleEdit,
        onDelete: handleDelete,
        onResendInvite: handleResendInvitation,
        getContent,
      }),
    [
      membersListData?.count,
      profile,
      costSettingsData,
      shouldShowCost,
      hasPermission,
      handleEdit,
      handleDelete,
      getContent,
    ],
  );

  const onSearchHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setOffset(0);
    setSearchQuery(e.target.value);
  };

  return (
    <>
      <PageHeader title={getContent('settings.members.title')} />
      <PageContainer>
        <div className={styles.membersActions}>
          <div>
            <Input
              placeholder={getContent('settings.members.searchPlaceholder')}
              type="text"
              size="medium"
              containerClassName={styles.membersSearch}
              icon="RiSearchLine"
              onChange={onSearchHandler}
              value={searchQuery}
            />
          </div>
          {hasPermission(PERMISSIONS.MEMBERS_CREATE) && (
            <Button variant="primary" onClick={handleSendInvitations}>
              {getContent('settings.members.inviteBtn')}
            </Button>
          )}
        </div>
        <div className={styles.dataTableContainer}>
          <DataTable
            data={members}
            columns={columns}
            isLoading={isTableLoading}
            onRowClick={handleEdit}
            defaultSortConfig={sortConfig}
            onSort={handleSortChange}
            useLocalSort={false}
          />
        </div>
        <Pagination data={membersListData} onPageChange={handlePageChange} />
        {inviteMembersDialog}
        {confirmDeleteDialog}
        {editMemberDialog}
      </PageContainer>
    </>
  );
}
