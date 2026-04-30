import { useQuery, useMutation } from '@tanstack/react-query';
import {
  CostSettings,
  organizationService,
} from '../services/organizationService';
import { QUERY_STALE_TIME } from 'globals/constants';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';

export const COST_SETTINGS_QUERY_KEY = ['costSettings'];

export default function useOrganization() {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const costSettings = useQuery({
    queryKey: COST_SETTINGS_QUERY_KEY,
    queryFn: () => organizationService.getCostSettings(organizationId),
    staleTime: QUERY_STALE_TIME,
    enabled: !!organizationId,
  });

  const updateCostSettings = useMutation({
    mutationFn: (costSettings: CostSettings) =>
      organizationService.updateCostSettings(costSettings, organizationId),
    onSuccess: () => {
      costSettings.refetch();
    },
  });

  return {
    costSettings,
    updateCostSettings,
  };
}
