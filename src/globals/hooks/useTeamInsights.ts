import { useQuery } from '@tanstack/react-query';
import { insightsService } from 'globals/services/insightsService';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';
import { QUERY_STALE_TIME } from 'globals/constants';

export const TEAM_INSIGHTS_QUERY_KEY = ['team-insights'];

export function useTeamInsights(teamId: string | null) {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  return useQuery({
    queryKey: [...TEAM_INSIGHTS_QUERY_KEY, teamId, organizationId],
    queryFn: () => insightsService.getTeamInsights(teamId!, organizationId),
    enabled: !!teamId && !!organizationId,
    staleTime: QUERY_STALE_TIME,
  });
}
