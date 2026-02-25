import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';
import { ProfileType } from 'globals/constants/profile';

export type CostSettings = {
  cost_is_active: boolean;
  currency_code?: string;
  cost_period?: string;
  cost_type?: string;
  cost_avg?: number | null;
  cost_visibility?: ProfileType;
};

export const organizationService = {
  getCostSettings: (organizationId: string): Promise<CostSettings> => {
    return apiClient
      .get(`/organizations/${organizationId}/cost`)
      .then(({ data }) => data);
  },

  updateCostSettings: (
    costSettings: CostSettings,
    organizationId: string,
  ): Promise<AxiosResponse> => {
    return apiClient.put(`/organizations/${organizationId}/cost`, costSettings);
  },
};
