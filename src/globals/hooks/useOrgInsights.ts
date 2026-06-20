import { useQuery } from '@tanstack/react-query';
import { insightsService } from 'globals/services/insightsService';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';
import { QUERY_STALE_TIME } from 'globals/constants';

export const ORG_INSIGHTS_QUERY_KEY = ['org-insights'];

export function useOrgInsights() {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  return useQuery({
    queryKey: [...ORG_INSIGHTS_QUERY_KEY, organizationId],
    queryFn: () => insightsService.getOrgInsights(organizationId),
    enabled: !!organizationId,
    staleTime: QUERY_STALE_TIME,
  });
}
