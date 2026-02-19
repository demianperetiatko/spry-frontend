import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';
import { ProfileType } from 'globals/constants/profile';

export type Profile = {
  email: string;
  id: number;
  name: string;
  photo_url?: string;
  type: ProfileType;
  permissions?: string[];
};

export const profileService = {
  getProfile: async (): Promise<Profile> => {
    const { data } = await apiClient.get('/users/profile/');
    return data;
  },

  updateProfile: (profileData: FormData): Promise<AxiosResponse> => {
    return apiClient.put('/users/profile/', profileData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  deleteAccount: (): Promise<AxiosResponse> => {
    return apiClient.get('/users/delete');
  },
};
