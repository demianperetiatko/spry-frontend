import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  CreateTeamValues,
  teamsService,
  UpdateTeamValues,
} from 'globals/services/teamsService';
import { MEMBERS_QUERY_KEY } from './useMembers';
import { QUERY_STALE_TIME } from 'globals/constants';
import { useUserOrganizations } from './useUserOrganizations';

export const TEAMS_QUERY_KEY = ['teams'];

export const useTeamsList = () => {
  const queryClient = useQueryClient();
  const { organizations } = useUserOrganizations();
  const organizationId = organizations[0]?.organization_id;

  const teamsListQuery = useQuery({
    queryKey: [...TEAMS_QUERY_KEY, organizationId],
    queryFn: () => {
      return teamsService.getTeamsList(organizationId).then(({ data }) => data);
    },
    staleTime: QUERY_STALE_TIME,
    enabled: !!organizationId,
  });

  const createTeam = useMutation({
    mutationFn: (values: CreateTeamValues) =>
      teamsService.createTeam(values, organizationId),
    onSuccess: () => {
      teamsListQuery.refetch();
    },
  });

  const editTeam = useMutation({
    mutationFn: (values: UpdateTeamValues) =>
      teamsService.updateTeam(values, organizationId),
    onSuccess: () => {
      teamsListQuery.refetch();
      queryClient.invalidateQueries({
        queryKey: MEMBERS_QUERY_KEY,
        refetchType: 'none',
      });
    },
  });

  const deleteTeam = useMutation({
    mutationFn: (teamId: number) =>
      teamsService.deleteTeam(teamId, organizationId),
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
