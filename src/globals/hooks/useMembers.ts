import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { membersService } from 'globals/services/membersService';
import { TEAMS_QUERY_KEY } from './useTeamsList';
import { QUERY_STALE_TIME } from 'globals/constants';

export const MEMBERS_QUERY_KEY = ['members'];

export const useMembers = (fetchList = true) => {
  const queryClient = useQueryClient();
  const membersList = useQuery({
    queryKey: MEMBERS_QUERY_KEY,
    queryFn: () => membersService.getMembers(),
    enabled: fetchList,
    staleTime: QUERY_STALE_TIME,
  });

  const inviteMembers = useMutation({
    mutationFn: membersService.sendInvitations,
    onSuccess: () => {
      fetchList && membersList.refetch();
    },
  });

  const resendInvitation = useMutation({
    mutationFn: membersService.resendInvitation,
  });

  const editMember = useMutation({
    mutationFn: membersService.editMember,
    onSuccess: () => {
      fetchList && membersList.refetch();
      queryClient.invalidateQueries({
        queryKey: TEAMS_QUERY_KEY,
        refetchType: 'none',
      });
    },
  });

  const deleteMember = useMutation({
    mutationFn: membersService.deleteMember,
    onSuccess: () => {
      fetchList && membersList.refetch();
    },
  });

  return {
    membersList: {
      ...membersList,
      data: membersList.data?.results || [],
    },
    editMember,
    inviteMembers,
    resendInvitation,
    deleteMember,
  };
};
