import { AxiosResponse } from 'axios';
import apiClient, { getGlobalOrganizationId } from 'globals/apiClient';
import { Member } from 'globals/types/Member';
import { Paginated } from 'globals/types';
import { MembersSettingsTableParams } from './membersSettinsServiceTypes';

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
    organizationId?: string,
    params?: MembersSettingsTableParams,
    all = false,
  ): Promise<Paginated<Member>> => {
    const orgId = organizationId || getGlobalOrganizationId();
    try {
      const { data } = await apiClient.get(`/organizations/${orgId}/members/`, {
        params: {
          ...params,
          offset,
          limit,
          search_query: searchQuery,
          sort_by: params?.sort_by || 'email',
          sort_order: params?.sort_order || 'asc',
            ...(all && { all: true }),
        },
      });
      return data;
    } catch (error) {
      return membersService._handleErrors(error);
    }
  },

  sendInvitations: (
    values: { emails: string[] },
    organizationId?: string,
  ): Promise<AxiosResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .post(`/organizations/${orgId}/members/`, values)
      .catch(membersService._handleErrors);
  },

  resendInvitation: (
    memberId: number,
    organizationId?: string,
  ): Promise<AxiosResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .post(`/organizations/${orgId}/members/${memberId}/resend-invitation`)
      .catch(membersService._handleErrors);
  },

  editMember: (
    { id, ...rest }: EditmemberFields,
    organizationId?: string,
  ): Promise<AxiosResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .put(`/organizations/${orgId}/members/${id}`, rest)
      .catch(membersService._handleErrors);
  },

  deleteMember: (
    memberId: number,
    organizationId?: string,
  ): Promise<AxiosResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .delete(`/organizations/${orgId}/members/${memberId}`)
      .catch(membersService._handleErrors);
  },
};
