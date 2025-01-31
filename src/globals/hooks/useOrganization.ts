import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { organizationService } from '../services/organizationService';

export const COST_SETTINGS_QUERY_KEY = ['costSettings'];

export default function useOrganization() {
  const costSettings = useQuery({
    queryKey: COST_SETTINGS_QUERY_KEY,
    queryFn: () =>
      organizationService.getCostSettings().then((response) => response.data),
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
    costSettings: costSettings.data,
    updateCostSettings,
  };
}
