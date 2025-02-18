import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { teamsService } from 'globals/services/teamsService';
import { MEMBERS_QUERY_KEY } from './useMembers';

export const TEAMS_QUERY_KEY = ['teams'];

export const useTeamsList = () => {
  const queryClient = useQueryClient();
  const teamsListQuery = useQuery({
    queryKey: TEAMS_QUERY_KEY,
    queryFn: () => {
      return teamsService.getTeamsList().then(({ data }) => data);
    },
    staleTime: 1000 * 60 * 5,
  });

  const createTeam = useMutation({
    mutationFn: teamsService.createTeam,
    onSuccess: () => {
      teamsListQuery.refetch();
    },
  });

  const editTeam = useMutation({
    mutationFn: teamsService.updateTeam,
    onSuccess: () => {
      teamsListQuery.refetch();
      queryClient.invalidateQueries({
        queryKey: MEMBERS_QUERY_KEY,
        refetchType: 'none',
      });
    },
  });

  const deleteTeam = useMutation({
    mutationFn: teamsService.deleteTeam,
    onSuccess: () => {
      teamsListQuery.refetch();
    },
  });

  return {
    teamsListQuery: {
      ...teamsListQuery,
      data: teamsListQuery.data || [],
    },
    createTeam,
    deleteTeam,
    editTeam,
  };
};
