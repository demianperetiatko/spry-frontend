import { AxiosResponse } from 'axios';
import apiClient, { getGlobalOrganizationId } from 'globals/apiClient';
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
  getCostSettings: (organizationId?: string): Promise<CostSettings> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .get(`/organizations/${orgId}/cost`)
      .then(({ data }) => data);
  },

  updateCostSettings: (
    costSettings: CostSettings,
    organizationId?: string,
  ): Promise<AxiosResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient.put(`/organizations/${orgId}/cost`, costSettings);
  },
};
