import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { organizationService } from '../services/organizationService';
import { QUERY_STALE_TIME } from 'globals/constants';

export const COST_SETTINGS_QUERY_KEY = ['costSettings'];

export default function useOrganization() {
  const costSettings = useQuery({
    queryKey: COST_SETTINGS_QUERY_KEY,
    queryFn: () => organizationService.getCostSettings(),
    staleTime: QUERY_STALE_TIME,
  });

  if (costSettings.error) {
    toast.error(costSettings.error.message);
  }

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
