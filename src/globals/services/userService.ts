import apiClient from '../apiClient';
import { Organization } from '../types/Organization';

export type UserData = {
  id: string;
  photo_url: string;
  email: string;
  name: string;
  organizations: Organization[];
};

export const userService = {
  _handleErrors: (error) => {
    if ('errors' in error) {
      let errorText = '';
      for (const key in error.errors) {
        const msg = error.errors[key];
        errorText += `${key}: ${msg}\n`;
      }
      throw new Error(errorText);
    } else {
      throw new Error(error?.response?.data?.detail || 'Something went wrong');
    }
  },

  getUser: async (): Promise<UserData> => {
    try {
      const { data } = await apiClient.get<UserData | { data: UserData }>(
        '/users/me',
        {
          skipRedirect: true,
        },
      );

      if ('data' in data && data.data) {
        return data.data;
      }

      return data as UserData;
    } catch (error) {
      return userService._handleErrors(error);
    }
  },
};
