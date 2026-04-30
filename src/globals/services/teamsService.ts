import { AxiosResponse } from 'axios';
import apiClient, { getGlobalOrganizationId } from 'globals/apiClient';
import { TeamDetails, TeamListItem } from 'globals/types/Team';
import { TeamListSettingsTableParams } from './teamsSettinsServiceTypes';

type TeamsListResponse = {
  data: TeamListItem[];
  total_count: number;
};

export type ParsedMember = {
  // member_id: number;
  user_id: number;
  role: 'manager' | 'member';
};

export type CreateTeamValues = {
  name: string;
  team_members: ParsedMember[];
};

export type UpdateTeamValues = CreateTeamValues & {
  team_id: number;
};

export const teamsService = {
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

  getTeamsList: (
    organizationId?: string,
    params?: TeamListSettingsTableParams,
  ): Promise<TeamsListResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .get(`/organizations/${orgId}/teams`, {
        params: {
          ...params,
          sort_by: params?.sort_by || 'name',
          sort_order: params?.sort_order || 'asc',
        },
      })
      .then(({ data }) => data)
      .catch(teamsService._handleErrors);
  },

  getTeamDetails: (
    teamId: number,
    organizationId?: string,
  ): Promise<TeamDetails> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .get(`/organizations/${orgId}/teams/${teamId}`)
      .then(({ data }) => data)
      .catch(teamsService._handleErrors);
  },

  createTeam: (
    values: CreateTeamValues,
    organizationId?: string,
  ): Promise<AxiosResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .post(`/organizations/${orgId}/teams`, values)
      .catch(teamsService._handleErrors);
  },

  updateTeam: (
    values: UpdateTeamValues,
    organizationId?: string,
  ): Promise<AxiosResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .put(`/organizations/${orgId}/teams/${values.team_id}`, {
        name: values.name,
        team_members: values.team_members,
      })
      .catch(teamsService._handleErrors);
  },

  deleteTeam: (
    teamId: number,
    organizationId?: string,
  ): Promise<AxiosResponse> => {
    const orgId = organizationId || getGlobalOrganizationId();
    return apiClient
      .delete(`/organizations/${orgId}/teams/${teamId}`)
      .catch(teamsService._handleErrors);
  },
};
