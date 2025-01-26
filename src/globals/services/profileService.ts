import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';

export type Profile = {
  name: string;
  email: string;
  photo_url?: string;
};

export type CostSettings = {
  cost_is_active: boolean;
  currency?: string;
  cost_period?: string;
  cost_type?: string;
  average_cost?: number;
  cost_visibility?: string;
};

export const profileService = {
  getProfile: async (): Promise<Profile> => {
    const { data } = await apiClient.get('/profile/');
    return data;
  },

  updateProfile: (profileData: FormData): Promise<AxiosResponse> => {
    return apiClient.put('/profile/', profileData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  deleteAccount: (): Promise<AxiosResponse> => {
    return apiClient.get('/auth/delete');
  },

  getCostSettings: (): Promise<AxiosResponse<CostSettings>> => {
    return apiClient.get('/settings/cost');
  },

  updateCostSettings: (costSettings: CostSettings): Promise<AxiosResponse> => {
    return apiClient.put('/settings/cost', costSettings);
  },
};
