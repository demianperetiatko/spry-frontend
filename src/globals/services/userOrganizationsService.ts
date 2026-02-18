import firebase from 'firebase/compat/app';
import User = firebase.User;
import apiClient from '../apiClient';
import { TeamListItem } from '../types';

type TeamsListResponse = {
  data: {
  organization_id: string,
  organization_name: string,
  role: string,
  status: string,
  member_id: string,
  type: string,
  permissions: string[]
  }[];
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

  getUserOrganizations: async (): Promise<TeamsListResponse> => {
    try {
      const { data } = await apiClient.get('/users/organizations');
      return data;
    } catch (error) {
      return userOrganizationsService._handleErrors(error);
    }
  },
};