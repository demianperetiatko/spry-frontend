import apiClient from '../globals/apiClient';

export type Profile = {
  name: string;
  email: string;
  photo_url?: string;
};

export const profileService = {
  getProfile: async (): Promise<Profile> => {
    const { data } = await apiClient.get('/profile/');
    return data;
  },

  updateProfile: async (profileData: FormData): Promise<Profile> => {
    const { data } = await apiClient.put('/profile/', profileData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  logout: async (): Promise<void> => {
    await apiClient.get('/auth/logout/');
  },

  deleteAccount: async (): Promise<void> => {
    await apiClient.get('/auth/delete');
  },
};
