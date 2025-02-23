import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';
import { TeamDetails, TeamListItem } from 'globals/types/Team';

type TeamsListResponse = {
  data: TeamListItem[];
  total_count: number;
};

export type ParsedMember = {
  member_id: number;
  type: 'manager' | 'member';
};

export type CreateTeamValues = {
  name: string;
  team_members: ParsedMember[];
};

type UpdateTeamValues = CreateTeamValues & {
  team_id: number;
};

export type TeamChartParams = {
  start_date: string;
  end_date: string;
  type: string;
};

export type PlotData = {
  Date: string;
  Recurring: number;
  'One-time': number;
  [key: string]: string | number;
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
  getTeamsList: (): Promise<TeamsListResponse> => {
    return apiClient
      .get('/team/')
      .then(({ data }) => data)
      .catch(teamsService._handleErrors);
  },

  getTeamDetails: (teamId: number): Promise<TeamDetails> => {
    return apiClient
      .get(`/team/${teamId}`)
      .then(({ data }) => data)
      .catch(teamsService._handleErrors);
  },

  getTeamChartData: (params: TeamChartParams): Promise<PlotData[]> => {
    return apiClient
      .get(`/team/chart/`, { params })
      .then(({ data }) => data.data)
      .catch(teamsService._handleErrors);
  },

  createTeam: (values: CreateTeamValues): Promise<AxiosResponse> => {
    return apiClient.post('/team/', values).catch(teamsService._handleErrors);
  },

  updateTeam: (values: UpdateTeamValues): Promise<AxiosResponse> => {
    return apiClient
      .put(`/team/${values.team_id}`, {
        name: values.name,
        team_members: values.team_members,
      })
      .catch(teamsService._handleErrors);
  },

  deleteTeam: (teamId: number): Promise<AxiosResponse> => {
    return apiClient
      .delete(`/team/${teamId}`)
      .catch(teamsService._handleErrors);
  },
};
