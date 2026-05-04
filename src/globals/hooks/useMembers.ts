import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  EditmemberFields,
  membersService,
} from 'globals/services/membersService';
import { TEAMS_QUERY_KEY } from './useTeamsList';
import { QUERY_STALE_TIME } from 'globals/constants';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';
import { MembersSettingsTableParams } from '../services/membersSettinsServiceTypes';

export const MEMBERS_QUERY_KEY = ['members'];

export const useMembers = (
  fetchList = true,
  offset = 0,
  limit = 20,
  searchQuery = '',
  params?: MembersSettingsTableParams,
  all = false,
) => {
  const queryClient = useQueryClient();
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const membersList = useQuery({
    queryKey: [
      ...MEMBERS_QUERY_KEY,
      offset,
      limit,
      searchQuery,
      organizationId,
      params,
      all,
    ],
    queryFn: () =>
      membersService.getMembers(
        offset,
        limit,
        searchQuery,
        organizationId,
        params,
        all,
      ),
    enabled: !!organizationId,
    staleTime: QUERY_STALE_TIME,
  });

  const inviteMembers = useMutation({
    mutationFn: (values: { emails: string[] }) =>
      membersService.sendInvitations(values, organizationId),
    onSuccess: () => {
      fetchList && membersList.refetch();
    },
  });

  const resendInvitation = useMutation({
    mutationFn: (memberId: number) =>
      membersService.resendInvitation(memberId, organizationId),
  });

  const editMember = useMutation({
    mutationFn: (values: EditmemberFields) =>
      membersService.editMember(values, organizationId),
    onSuccess: () => {
      fetchList && membersList.refetch();
      queryClient.invalidateQueries({
        queryKey: TEAMS_QUERY_KEY,
        refetchType: 'none',
      });
    },
  });

  const deleteMember = useMutation({
    mutationFn: (memberId: number) =>
      membersService.deleteMember(memberId, organizationId),
    onSuccess: () => {
      fetchList && membersList.refetch();
    },
  });

  return {
    membersList: {
      ...membersList,
      data: membersList.data?.results || [],
      paginatedData: membersList.data,
    },
    editMember,
    inviteMembers,
    resendInvitation,
    deleteMember,
  };
};
