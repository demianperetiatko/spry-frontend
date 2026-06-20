import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { insightsService, InsightTabSettingsRaw } from 'globals/services/insightsService';
import { useSelectedOrganizationId } from 'globals/hooks/useSelectedOrganizationId';

const QUERY_KEY = ['insight-settings'];

export function useInsightSettings() {
  const { selectedOrgId } = useSelectedOrganizationId();

  return useQuery({
    queryKey: [...QUERY_KEY, selectedOrgId],
    queryFn: () => insightsService.getSettings(selectedOrgId),
    enabled: !!selectedOrgId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateInsightTabSettings() {
  const { selectedOrgId } = useSelectedOrganizationId();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      tab,
      patch,
    }: {
      tab: string;
      patch: { generation_frequency?: string; data_horizon?: string };
    }) => insightsService.updateTabSettings(tab, patch, selectedOrgId),
    onSuccess: (newData) => {
      queryClient.setQueryData([...QUERY_KEY, selectedOrgId], newData);
    },
  });
}
