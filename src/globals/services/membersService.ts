import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';
import { Member } from 'globals/types/Member';
import { Paginated } from 'globals/types';

export type EditmemberFields = Pick<Member, 'id' | 'cost' | 'teams'>;

export const membersService = {
  _handleErrors: (error) => {
    if ('errors' in error) {
      let errorText = '';
      for (const key in error.errors) {
        const msg = error.errors[key];
        errorText += `${key}: ${msg}\n`;
      }
      throw new Error(errorText);
    } else {
      const errorDetail = error?.response?.data?.detail;
      if (errorDetail && typeof errorDetail === 'object') {
        throw error;
      } else {
        throw new Error(errorDetail || 'Something went wrong');
      }
    }
  },
  getMembers: async (
    offset = 0,
    limit = 20,
    searchQuery = '',
  ): Promise<Paginated<Member>> => {
    try {
      const { data } = await apiClient.get('/members/', {
        params: { offset, limit, search_query: searchQuery },
      });
      return data;
    } catch (error) {
      return membersService._handleErrors(error);
    }
  },

  sendInvitations: (values: { emails: string[] }): Promise<AxiosResponse> => {
    return apiClient
      .post('/member/', values)
      .catch(membersService._handleErrors);
  },

  resendInvitation: (memberId: number): Promise<AxiosResponse> => {
    return apiClient
      .post(`/member/${memberId}/resend-invitation`)
      .catch(membersService._handleErrors);
  },

  editMember: ({ id, ...rest }: EditmemberFields): Promise<AxiosResponse> => {
    return apiClient
      .put(`/member/${id}/`, rest)
      .catch(membersService._handleErrors);
  },

  deleteMember: (memberId: number): Promise<AxiosResponse> => {
    return apiClient
      .delete(`/member/${memberId}`)
      .catch(membersService._handleErrors);
  },
};
