import { useQuery } from '@tanstack/react-query';
import { teamsService } from 'globals/services/teamsService';

export const TEAM_QUERY_KEY = 'team';

export const useTeam = (teamId?: number) => {
  return useQuery({
    queryKey: [TEAM_QUERY_KEY, teamId],
    queryFn: () => teamsService.getTeamDetails(teamId!),
    enabled: !!teamId,
  });
};
