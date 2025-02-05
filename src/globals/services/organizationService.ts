import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';

export type CostSettings = {
  cost_is_active: boolean;
  currency?: string;
  cost_period?: string;
  cost_type?: string;
  average_cost?: number;
  cost_visibility?: string;
};

export const organizationService = {
  getCostSettings: (): Promise<CostSettings> => {
    return apiClient.get('/settings/cost').then(({ data }) => data);
  },

  updateCostSettings: (costSettings: CostSettings): Promise<AxiosResponse> => {
    return apiClient.put('/settings/cost', costSettings);
  },
};
