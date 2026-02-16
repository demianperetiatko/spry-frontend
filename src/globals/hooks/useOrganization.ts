import { useQuery, useMutation } from '@tanstack/react-query';
import { organizationService } from '../services/organizationService';
import { QUERY_STALE_TIME } from 'globals/constants';
import { useUserOrganizations } from './useUserOrganizations';

export const COST_SETTINGS_QUERY_KEY = ['costSettings'];

export default function useOrganization() {
  const { organizations } = useUserOrganizations();
  const organizationId = organizations[0]?.organization_id;

  const costSettings = useQuery({
    queryKey: COST_SETTINGS_QUERY_KEY,
    queryFn: () => organizationService.getCostSettings(organizationId),
    staleTime: QUERY_STALE_TIME,
    enabled: !!organizationId,
  });

  const updateCostSettings = useMutation({
    mutationFn: organizationService.updateCostSettings,
    onSuccess: () => {
      costSettings.refetch();
    },
  });

  return {
    costSettings,
    updateCostSettings,
  };
}
