import { useMutation, useQuery } from '@tanstack/react-query';
import { teamsService } from 'globals/services/teamsService';
import { useQueryClient } from '@tanstack/react-query';
import { TEAMS_QUERY_KEY } from './useTeamsList';

export const TEAM_QUERY_KEY = 'team';

export const useTeam = (teamId?: number) => {
  const queryClient = useQueryClient();
  const teamQuery = useQuery({
    queryKey: [TEAM_QUERY_KEY, teamId],
    queryFn: () => teamsService.getTeamDetails(teamId!),
    enabled: !!teamId,
  });

  const editTeam = useMutation({
    mutationFn: teamsService.createTeam,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: TEAMS_QUERY_KEY,
      });
    },
  });

  return {
    teamDetails: teamQuery.data,
    isFetching: teamQuery.isFetching,
    editTeam,
  };
};
