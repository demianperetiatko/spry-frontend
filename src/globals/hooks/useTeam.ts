import { useQuery } from '@tanstack/react-query';
import { teamsService } from 'globals/services/teamsService';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';

export const TEAM_QUERY_KEY = 'team';

export const useTeam = (teamId?: number) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  return useQuery({
    queryKey: [TEAM_QUERY_KEY, teamId, organizationId],
    queryFn: () => teamsService.getTeamDetails(teamId!, organizationId),
    enabled: !!teamId && !!organizationId,
  });
};
