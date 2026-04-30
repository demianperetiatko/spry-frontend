import apiClient from '../apiClient';
import { Organization } from '../types/Organization';

type OrganizationsResponse = {
  data: {
    id: string;
    photo_url: string;
    email: string;
    name: string;
    organizations: Organization[];
  };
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

  getUser: async (): Promise<OrganizationsResponse> => {
    try {
      const { data } = await apiClient.get('/users/me', {
        skipRedirect: true,
      });

      return data;
    } catch (error) {
      return userService._handleErrors(error);
    }
  },
};
