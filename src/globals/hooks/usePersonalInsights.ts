import { useQuery } from '@tanstack/react-query';
import { insightsService } from 'globals/services/insightsService';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';
import { QUERY_STALE_TIME } from 'globals/constants';
import useProfile from './useProfile';

export const PERSONAL_INSIGHTS_QUERY_KEY = ['personal-insights'];

export function usePersonalInsights() {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();
  const { profile } = useProfile();

  return useQuery({
    queryKey: [...PERSONAL_INSIGHTS_QUERY_KEY, profile?.id, organizationId],
    queryFn: () =>
      insightsService.getPersonalInsights(String(profile!.id), organizationId),
    enabled: !!profile?.id && !!organizationId,
    staleTime: QUERY_STALE_TIME,
  });
}
