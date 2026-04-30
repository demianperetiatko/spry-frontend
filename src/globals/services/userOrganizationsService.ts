import apiClient from '../apiClient';
import { Organization } from '../types/Organization';

type OrganizationsResponse = {
  data: Organization[];
};

export const userOrganizationsService = {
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

  getUserOrganizations: async (): Promise<OrganizationsResponse> => {
    try {
      const { data } = await apiClient.get('/users/organizations');
      return data;
    } catch (error) {
      return userOrganizationsService._handleErrors(error);
    }
  },
};
