import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';
import { Team } from 'globals/types/Team';

type GetTeamsResponse = {
  data: Team[];
  total_count: number;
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
  getTeams: (): Promise<GetTeamsResponse> => {
    return apiClient
      .get('/team/')
      .then(({ data }) => data)
      .catch(teamsService._handleErrors);
  },

  createTeam: (values: {
    emails: string[];
    name: string;
  }): Promise<AxiosResponse> => {
    return apiClient.post('/team/', values).catch(teamsService._handleErrors);
  },

  deleteTeam: (teamId: number): Promise<AxiosResponse> => {
    return apiClient
      .delete(`/team/${teamId}`)
      .catch(teamsService._handleErrors);
  },
};
